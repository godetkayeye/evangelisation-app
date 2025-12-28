<?php

namespace App\Controller;

use App\Entity\Feedback;
use App\Repository\FeedbackRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/feedbacks', name: 'api_feedbacks_')]
class FeedbackController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(FeedbackRepository $repository, Request $request): JsonResponse
    {
        $type = $request->query->get('type');
        $feedbacks = $type 
            ? $repository->findBy(['type' => $type])
            : $repository->findAll();
        
        return $this->json($feedbacks, Response::HTTP_OK, [], ['groups' => 'feedback:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, FeedbackRepository $repository): JsonResponse
    {
        $feedback = $repository->find($id);
        if (!$feedback) {
            return $this->json(['error' => 'Feedback non trouvé'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($feedback, Response::HTTP_OK, [], ['groups' => 'feedback:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $feedback = new Feedback();
        
        $feedback->setType($data['type'] ?? 'enquete');
        $feedback->setTitre($data['titre'] ?? null);
        $feedback->setContenu($data['contenu'] ?? '');
        $feedback->setAuteur($data['auteur'] ?? null);
        $feedback->setNoteSatisfaction($data['noteSatisfaction'] ?? null);
        $feedback->setRecommandations($data['recommandations'] ?? null);

        $errors = $this->validator->validate($feedback);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($feedback);
        $this->em->flush();

        return $this->json($feedback, Response::HTTP_CREATED, [], ['groups' => 'feedback:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, FeedbackRepository $repository): JsonResponse
    {
        $feedback = $repository->find($id);
        if (!$feedback) {
            return $this->json(['error' => 'Feedback non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['type'])) $feedback->setType($data['type']);
        if (isset($data['titre'])) $feedback->setTitre($data['titre']);
        if (isset($data['contenu'])) $feedback->setContenu($data['contenu']);
        if (isset($data['auteur'])) $feedback->setAuteur($data['auteur']);
        if (isset($data['noteSatisfaction'])) $feedback->setNoteSatisfaction($data['noteSatisfaction']);
        if (isset($data['recommandations'])) $feedback->setRecommandations($data['recommandations']);
        
        $feedback->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($feedback);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($feedback, Response::HTTP_OK, [], ['groups' => 'feedback:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, FeedbackRepository $repository): JsonResponse
    {
        $feedback = $repository->find($id);
        if (!$feedback) {
            return $this->json(['error' => 'Feedback non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($feedback);
        $this->em->flush();

        return $this->json(['message' => 'Feedback supprimé'], Response::HTTP_OK);
    }
}

