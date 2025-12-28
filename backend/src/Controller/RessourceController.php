<?php

namespace App\Controller;

use App\Entity\Ressource;
use App\Repository\RessourceRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/ressources', name: 'api_ressources_')]
class RessourceController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(RessourceRepository $repository, Request $request): JsonResponse
    {
        $type = $request->query->get('type');
        $ressources = $type 
            ? $repository->findBy(['type' => $type])
            : $repository->findAll();
        
        return $this->json($ressources, Response::HTTP_OK, [], ['groups' => 'ressource:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, RessourceRepository $repository): JsonResponse
    {
        $ressource = $repository->find($id);
        if (!$ressource) {
            return $this->json(['error' => 'Ressource non trouvée'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($ressource, Response::HTTP_OK, [], ['groups' => 'ressource:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $ressource = new Ressource();
        
        $ressource->setTitre($data['titre'] ?? '');
        $ressource->setDescription($data['description'] ?? null);
        $ressource->setType($data['type'] ?? 'document');
        $ressource->setFichier($data['fichier'] ?? null);
        $ressource->setLien($data['lien'] ?? null);
        $ressource->setCategorie($data['categorie'] ?? null);

        $errors = $this->validator->validate($ressource);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($ressource);
        $this->em->flush();

        return $this->json($ressource, Response::HTTP_CREATED, [], ['groups' => 'ressource:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, RessourceRepository $repository): JsonResponse
    {
        $ressource = $repository->find($id);
        if (!$ressource) {
            return $this->json(['error' => 'Ressource non trouvée'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['titre'])) $ressource->setTitre($data['titre']);
        if (isset($data['description'])) $ressource->setDescription($data['description']);
        if (isset($data['type'])) $ressource->setType($data['type']);
        if (isset($data['fichier'])) $ressource->setFichier($data['fichier']);
        if (isset($data['lien'])) $ressource->setLien($data['lien']);
        if (isset($data['categorie'])) $ressource->setCategorie($data['categorie']);
        
        $ressource->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($ressource);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($ressource, Response::HTTP_OK, [], ['groups' => 'ressource:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, RessourceRepository $repository): JsonResponse
    {
        $ressource = $repository->find($id);
        if (!$ressource) {
            return $this->json(['error' => 'Ressource non trouvée'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($ressource);
        $this->em->flush();

        return $this->json(['message' => 'Ressource supprimée'], Response::HTTP_OK);
    }
}

