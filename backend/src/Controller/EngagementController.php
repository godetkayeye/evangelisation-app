<?php

namespace App\Controller;

use App\Entity\Engagement;
use App\Repository\EngagementRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/engagements', name: 'api_engagements_')]
class EngagementController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(EngagementRepository $repository, Request $request): JsonResponse
    {
        $type = $request->query->get('type');
        $engagements = $type 
            ? $repository->findBy(['type' => $type])
            : $repository->findAll();
        
        return $this->json($engagements, Response::HTTP_OK, [], ['groups' => 'engagement:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, EngagementRepository $repository): JsonResponse
    {
        $engagement = $repository->find($id);
        if (!$engagement) {
            return $this->json(['error' => 'Engagement non trouvé'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($engagement, Response::HTTP_OK, [], ['groups' => 'engagement:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $engagement = new Engagement();
        
        $engagement->setType($data['type'] ?? '');
        $engagement->setPlateforme($data['plateforme'] ?? '');
        $engagement->setNombreVues($data['nombreVues'] ?? 0);
        $engagement->setNombreInteractions($data['nombreInteractions'] ?? 0);
        $engagement->setNombreInvitationsEnvoyees($data['nombreInvitationsEnvoyees'] ?? 0);
        $engagement->setNombreReponses($data['nombreReponses'] ?? 0);
        $engagement->setDate(new \DateTime($data['date'] ?? 'now'));
        $engagement->setNotes($data['notes'] ?? null);

        $errors = $this->validator->validate($engagement);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($engagement);
        $this->em->flush();

        return $this->json($engagement, Response::HTTP_CREATED, [], ['groups' => 'engagement:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, EngagementRepository $repository): JsonResponse
    {
        $engagement = $repository->find($id);
        if (!$engagement) {
            return $this->json(['error' => 'Engagement non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['type'])) $engagement->setType($data['type']);
        if (isset($data['plateforme'])) $engagement->setPlateforme($data['plateforme']);
        if (isset($data['nombreVues'])) $engagement->setNombreVues($data['nombreVues']);
        if (isset($data['nombreInteractions'])) $engagement->setNombreInteractions($data['nombreInteractions']);
        if (isset($data['nombreInvitationsEnvoyees'])) $engagement->setNombreInvitationsEnvoyees($data['nombreInvitationsEnvoyees']);
        if (isset($data['nombreReponses'])) $engagement->setNombreReponses($data['nombreReponses']);
        if (isset($data['date'])) $engagement->setDate(new \DateTime($data['date']));
        if (isset($data['notes'])) $engagement->setNotes($data['notes']);
        
        $engagement->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($engagement);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($engagement, Response::HTTP_OK, [], ['groups' => 'engagement:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, EngagementRepository $repository): JsonResponse
    {
        $engagement = $repository->find($id);
        if (!$engagement) {
            return $this->json(['error' => 'Engagement non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($engagement);
        $this->em->flush();

        return $this->json(['message' => 'Engagement supprimé'], Response::HTTP_OK);
    }
}

