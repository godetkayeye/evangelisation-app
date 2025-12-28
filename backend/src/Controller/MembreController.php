<?php

namespace App\Controller;

use App\Entity\Membre;
use App\Repository\MembreRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/membres', name: 'api_membres_')]
class MembreController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private SerializerInterface $serializer,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(MembreRepository $repository): JsonResponse
    {
        $membres = $repository->findAll();
        $membresData = array_map(function($membre) {
            return [
                'id' => $membre->getId(),
                'nom' => $membre->getNom(),
                'prenom' => $membre->getPrenom(),
                'email' => $membre->getEmail(),
                'telephone' => $membre->getTelephone(),
                'adresse' => $membre->getAdresse(),
                'statut' => $membre->getStatut(),
                'notes' => $membre->getNotes(),
                'dateAdhesion' => $membre->getDateAdhesion() ? $membre->getDateAdhesion()->format('Y-m-d') : null,
                'createdAt' => $membre->getCreatedAt() ? $membre->getCreatedAt()->format('Y-m-d H:i:s') : null,
                'updatedAt' => $membre->getUpdatedAt() ? $membre->getUpdatedAt()->format('Y-m-d H:i:s') : null,
            ];
        }, $membres);
        return $this->json($membresData, Response::HTTP_OK);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, MembreRepository $repository): JsonResponse
    {
        $membre = $repository->find($id);
        if (!$membre) {
            return $this->json(['error' => 'Membre non trouvé'], Response::HTTP_NOT_FOUND);
        }
        $membreData = [
            'id' => $membre->getId(),
            'nom' => $membre->getNom(),
            'prenom' => $membre->getPrenom(),
            'email' => $membre->getEmail(),
            'telephone' => $membre->getTelephone(),
            'adresse' => $membre->getAdresse(),
            'statut' => $membre->getStatut(),
            'notes' => $membre->getNotes(),
            'dateAdhesion' => $membre->getDateAdhesion() ? $membre->getDateAdhesion()->format('Y-m-d') : null,
            'createdAt' => $membre->getCreatedAt() ? $membre->getCreatedAt()->format('Y-m-d H:i:s') : null,
            'updatedAt' => $membre->getUpdatedAt() ? $membre->getUpdatedAt()->format('Y-m-d H:i:s') : null,
        ];
        return $this->json($membreData, Response::HTTP_OK);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        try {
            $data = json_decode($request->getContent(), true);
            
            if (!$data) {
                return $this->json(['error' => 'Données JSON invalides'], Response::HTTP_BAD_REQUEST);
            }
            
            $membre = new Membre();
            
            $membre->setNom($data['nom'] ?? '');
            $membre->setPrenom($data['prenom'] ?? '');
            $membre->setEmail($data['email'] ?? '');
            $membre->setTelephone($data['telephone'] ?? null);
            $membre->setAdresse($data['adresse'] ?? null);
            $membre->setStatut($data['statut'] ?? 'actif');
            $membre->setNotes($data['notes'] ?? null);
            
            // dateAdhesion et createdAt sont initialisés dans le constructeur
            // Si une date d'adhésion est fournie, on l'utilise
            if (isset($data['dateAdhesion']) && !empty($data['dateAdhesion'])) {
                try {
                    $membre->setDateAdhesion(new \DateTime($data['dateAdhesion']));
                } catch (\Exception $e) {
                    return $this->json(['error' => 'Format de date invalide'], Response::HTTP_BAD_REQUEST);
                }
            }
            
            $errors = $this->validator->validate($membre);
            if (count($errors) > 0) {
                $errorMessages = [];
                foreach ($errors as $error) {
                    $errorMessages[$error->getPropertyPath()] = $error->getMessage();
                }
                return $this->json(['errors' => $errorMessages], Response::HTTP_BAD_REQUEST);
            }

            $this->em->persist($membre);
            $this->em->flush();

            // Convertir l'objet en tableau pour éviter les problèmes de sérialisation
            $membreData = [
                'id' => $membre->getId(),
                'nom' => $membre->getNom(),
                'prenom' => $membre->getPrenom(),
                'email' => $membre->getEmail(),
                'telephone' => $membre->getTelephone(),
                'adresse' => $membre->getAdresse(),
                'statut' => $membre->getStatut(),
                'notes' => $membre->getNotes(),
                'dateAdhesion' => $membre->getDateAdhesion() ? $membre->getDateAdhesion()->format('Y-m-d') : null,
                'createdAt' => $membre->getCreatedAt() ? $membre->getCreatedAt()->format('Y-m-d H:i:s') : null,
                'updatedAt' => $membre->getUpdatedAt() ? $membre->getUpdatedAt()->format('Y-m-d H:i:s') : null,
            ];

            return $this->json($membreData, Response::HTTP_CREATED);
        } catch (\Exception $e) {
            return $this->json([
                'error' => 'Erreur lors de la création du membre',
                'message' => $e->getMessage()
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, MembreRepository $repository): JsonResponse
    {
        $membre = $repository->find($id);
        if (!$membre) {
            return $this->json(['error' => 'Membre non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['nom'])) $membre->setNom($data['nom']);
        if (isset($data['prenom'])) $membre->setPrenom($data['prenom']);
        if (isset($data['email'])) $membre->setEmail($data['email']);
        if (isset($data['telephone'])) $membre->setTelephone($data['telephone']);
        if (isset($data['adresse'])) $membre->setAdresse($data['adresse']);
        if (isset($data['statut'])) $membre->setStatut($data['statut']);
        if (isset($data['notes'])) $membre->setNotes($data['notes']);
        
        $membre->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($membre);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        // Convertir l'objet en tableau
        $membreData = [
            'id' => $membre->getId(),
            'nom' => $membre->getNom(),
            'prenom' => $membre->getPrenom(),
            'email' => $membre->getEmail(),
            'telephone' => $membre->getTelephone(),
            'adresse' => $membre->getAdresse(),
            'statut' => $membre->getStatut(),
            'notes' => $membre->getNotes(),
            'dateAdhesion' => $membre->getDateAdhesion() ? $membre->getDateAdhesion()->format('Y-m-d') : null,
            'createdAt' => $membre->getCreatedAt() ? $membre->getCreatedAt()->format('Y-m-d H:i:s') : null,
            'updatedAt' => $membre->getUpdatedAt() ? $membre->getUpdatedAt()->format('Y-m-d H:i:s') : null,
        ];

        return $this->json($membreData, Response::HTTP_OK);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, MembreRepository $repository): JsonResponse
    {
        $membre = $repository->find($id);
        if (!$membre) {
            return $this->json(['error' => 'Membre non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($membre);
        $this->em->flush();

        return $this->json(['message' => 'Membre supprimé'], Response::HTTP_OK);
    }
}

