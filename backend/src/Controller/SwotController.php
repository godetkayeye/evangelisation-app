<?php

namespace App\Controller;

use App\Entity\Swot;
use App\Repository\SwotRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/swot', name: 'api_swot_')]
class SwotController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(SwotRepository $repository, Request $request): JsonResponse
    {
        $categorie = $request->query->get('categorie');
        
        if ($categorie) {
            $swots = $repository->findByCategorie($categorie);
        } else {
            $swots = $repository->findAll();
        }
        
        return $this->json($swots, Response::HTTP_OK, [], ['groups' => 'swot:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, SwotRepository $repository): JsonResponse
    {
        $swot = $repository->find($id);
        if (!$swot) {
            return $this->json(['error' => 'Élément SWOT non trouvé'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($swot, Response::HTTP_OK, [], ['groups' => 'swot:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $swot = new Swot();
        
        $swot->setCategorie($data['categorie'] ?? '');
        $swot->setDescription($data['description'] ?? '');
        $swot->setPriorite($data['priorite'] ?? null);
        $swot->setActions($data['actions'] ?? null);

        $errors = $this->validator->validate($swot);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($swot);
        $this->em->flush();

        return $this->json($swot, Response::HTTP_CREATED, [], ['groups' => 'swot:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, SwotRepository $repository): JsonResponse
    {
        $swot = $repository->find($id);
        if (!$swot) {
            return $this->json(['error' => 'Élément SWOT non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['categorie'])) $swot->setCategorie($data['categorie']);
        if (isset($data['description'])) $swot->setDescription($data['description']);
        if (isset($data['priorite'])) $swot->setPriorite($data['priorite']);
        if (isset($data['actions'])) $swot->setActions($data['actions']);
        
        $swot->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($swot);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($swot, Response::HTTP_OK, [], ['groups' => 'swot:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, SwotRepository $repository): JsonResponse
    {
        $swot = $repository->find($id);
        if (!$swot) {
            return $this->json(['error' => 'Élément SWOT non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($swot);
        $this->em->flush();

        return $this->json(['message' => 'Élément SWOT supprimé'], Response::HTTP_OK);
    }
}

