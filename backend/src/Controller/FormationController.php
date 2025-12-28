<?php

namespace App\Controller;

use App\Entity\Formation;
use App\Repository\FormationRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/formations', name: 'api_formations_')]
class FormationController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(FormationRepository $repository): JsonResponse
    {
        $formations = $repository->findAll();
        return $this->json($formations, Response::HTTP_OK, [], ['groups' => 'formation:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, FormationRepository $repository): JsonResponse
    {
        $formation = $repository->find($id);
        if (!$formation) {
            return $this->json(['error' => 'Formation non trouvée'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($formation, Response::HTTP_OK, [], ['groups' => 'formation:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $formation = new Formation();
        
        $formation->setTitre($data['titre'] ?? '');
        $formation->setDescription($data['description'] ?? null);
        $formation->setDateDebut(new \DateTime($data['dateDebut'] ?? 'now'));
        $formation->setDateFin(isset($data['dateFin']) ? new \DateTime($data['dateFin']) : null);
        $formation->setFormateur($data['formateur'] ?? null);
        $formation->setNombreParticipantsMax($data['nombreParticipantsMax'] ?? null);
        $formation->setStatut($data['statut'] ?? 'planifie');

        $errors = $this->validator->validate($formation);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($formation);
        $this->em->flush();

        return $this->json($formation, Response::HTTP_CREATED, [], ['groups' => 'formation:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, FormationRepository $repository): JsonResponse
    {
        $formation = $repository->find($id);
        if (!$formation) {
            return $this->json(['error' => 'Formation non trouvée'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['titre'])) $formation->setTitre($data['titre']);
        if (isset($data['description'])) $formation->setDescription($data['description']);
        if (isset($data['dateDebut'])) $formation->setDateDebut(new \DateTime($data['dateDebut']));
        if (isset($data['dateFin'])) $formation->setDateFin(new \DateTime($data['dateFin']));
        if (isset($data['formateur'])) $formation->setFormateur($data['formateur']);
        if (isset($data['nombreParticipants'])) $formation->setNombreParticipants($data['nombreParticipants']);
        if (isset($data['nombreParticipantsMax'])) $formation->setNombreParticipantsMax($data['nombreParticipantsMax']);
        if (isset($data['statut'])) $formation->setStatut($data['statut']);
        if (isset($data['feedback'])) $formation->setFeedback($data['feedback']);
        if (isset($data['noteMoyenne'])) $formation->setNoteMoyenne($data['noteMoyenne']);
        
        $formation->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($formation);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($formation, Response::HTTP_OK, [], ['groups' => 'formation:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, FormationRepository $repository): JsonResponse
    {
        $formation = $repository->find($id);
        if (!$formation) {
            return $this->json(['error' => 'Formation non trouvée'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($formation);
        $this->em->flush();

        return $this->json(['message' => 'Formation supprimée'], Response::HTTP_OK);
    }
}

