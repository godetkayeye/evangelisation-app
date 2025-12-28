<?php

namespace App\Controller;

use App\Entity\Evenement;
use App\Repository\EvenementRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/evenements', name: 'api_evenements_')]
class EvenementController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private SerializerInterface $serializer,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(EvenementRepository $repository, Request $request): JsonResponse
    {
        $statut = $request->query->get('statut');
        
        if ($statut === 'a_venir') {
            $evenements = $repository->findEvenementsAVenir();
        } elseif ($statut === 'passes') {
            $evenements = $repository->findEvenementsPasses();
        } else {
            $evenements = $repository->findAll();
        }
        
        return $this->json($evenements, Response::HTTP_OK, [], ['groups' => 'evenement:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, EvenementRepository $repository): JsonResponse
    {
        $evenement = $repository->find($id);
        if (!$evenement) {
            return $this->json(['error' => 'Événement non trouvé'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($evenement, Response::HTTP_OK, [], ['groups' => 'evenement:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $evenement = new Evenement();
        
        $evenement->setTitre($data['titre'] ?? '');
        $evenement->setDescription($data['description'] ?? null);
        $evenement->setDateDebut(new \DateTime($data['dateDebut'] ?? 'now'));
        $evenement->setDateFin(isset($data['dateFin']) ? new \DateTime($data['dateFin']) : null);
        $evenement->setLieu($data['lieu'] ?? null);
        $evenement->setNombreParticipantsAttendus($data['nombreParticipantsAttendus'] ?? 0);
        $evenement->setStatut($data['statut'] ?? 'planifie');

        $errors = $this->validator->validate($evenement);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($evenement);
        $this->em->flush();

        return $this->json($evenement, Response::HTTP_CREATED, [], ['groups' => 'evenement:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, EvenementRepository $repository): JsonResponse
    {
        $evenement = $repository->find($id);
        if (!$evenement) {
            return $this->json(['error' => 'Événement non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['titre'])) $evenement->setTitre($data['titre']);
        if (isset($data['description'])) $evenement->setDescription($data['description']);
        if (isset($data['dateDebut'])) $evenement->setDateDebut(new \DateTime($data['dateDebut']));
        if (isset($data['dateFin'])) $evenement->setDateFin(new \DateTime($data['dateFin']));
        if (isset($data['lieu'])) $evenement->setLieu($data['lieu']);
        if (isset($data['nombreParticipants'])) $evenement->setNombreParticipants($data['nombreParticipants']);
        if (isset($data['nombreParticipantsAttendus'])) $evenement->setNombreParticipantsAttendus($data['nombreParticipantsAttendus']);
        if (isset($data['statut'])) $evenement->setStatut($data['statut']);
        if (isset($data['evaluation'])) $evenement->setEvaluation($data['evaluation']);
        if (isset($data['noteSatisfaction'])) $evenement->setNoteSatisfaction($data['noteSatisfaction']);
        if (isset($data['retours'])) $evenement->setRetours($data['retours']);
        
        $evenement->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($evenement);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($evenement, Response::HTTP_OK, [], ['groups' => 'evenement:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, EvenementRepository $repository): JsonResponse
    {
        $evenement = $repository->find($id);
        if (!$evenement) {
            return $this->json(['error' => 'Événement non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($evenement);
        $this->em->flush();

        return $this->json(['message' => 'Événement supprimé'], Response::HTTP_OK);
    }
}

