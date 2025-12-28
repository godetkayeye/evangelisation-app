<?php

namespace App\Controller;

use App\Entity\Budget;
use App\Repository\BudgetRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/budgets', name: 'api_budgets_')]
class BudgetController extends AbstractController
{
    public function __construct(
        private EntityManagerInterface $em,
        private ValidatorInterface $validator
    ) {}

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(BudgetRepository $repository, Request $request): JsonResponse
    {
        $type = $request->query->get('type');
        $budgets = $type 
            ? $repository->findBy(['type' => $type])
            : $repository->findAll();
        
        return $this->json($budgets, Response::HTTP_OK, [], ['groups' => 'budget:read']);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, BudgetRepository $repository): JsonResponse
    {
        $budget = $repository->find($id);
        if (!$budget) {
            return $this->json(['error' => 'Budget non trouvé'], Response::HTTP_NOT_FOUND);
        }
        return $this->json($budget, Response::HTTP_OK, [], ['groups' => 'budget:read']);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $budget = new Budget();
        
        $budget->setLibelle($data['libelle'] ?? '');
        $budget->setType($data['type'] ?? 'depense');
        $budget->setMontant($data['montant'] ?? '0');
        $budget->setMontantReel($data['montantReel'] ?? null);
        $budget->setDate(new \DateTime($data['date'] ?? 'now'));
        $budget->setCategorie($data['categorie'] ?? null);
        $budget->setDescription($data['description'] ?? null);
        $budget->setCampagne($data['campagne'] ?? null);

        $errors = $this->validator->validate($budget);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->persist($budget);
        $this->em->flush();

        return $this->json($budget, Response::HTTP_CREATED, [], ['groups' => 'budget:read']);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT', 'PATCH'])]
    public function update(int $id, Request $request, BudgetRepository $repository): JsonResponse
    {
        $budget = $repository->find($id);
        if (!$budget) {
            return $this->json(['error' => 'Budget non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        
        if (isset($data['libelle'])) $budget->setLibelle($data['libelle']);
        if (isset($data['type'])) $budget->setType($data['type']);
        if (isset($data['montant'])) $budget->setMontant($data['montant']);
        if (isset($data['montantReel'])) $budget->setMontantReel($data['montantReel']);
        if (isset($data['date'])) $budget->setDate(new \DateTime($data['date']));
        if (isset($data['categorie'])) $budget->setCategorie($data['categorie']);
        if (isset($data['description'])) $budget->setDescription($data['description']);
        if (isset($data['campagne'])) $budget->setCampagne($data['campagne']);
        
        $budget->setUpdatedAt(new \DateTime());

        $errors = $this->validator->validate($budget);
        if (count($errors) > 0) {
            return $this->json($errors, Response::HTTP_BAD_REQUEST);
        }

        $this->em->flush();

        return $this->json($budget, Response::HTTP_OK, [], ['groups' => 'budget:read']);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, BudgetRepository $repository): JsonResponse
    {
        $budget = $repository->find($id);
        if (!$budget) {
            return $this->json(['error' => 'Budget non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $this->em->remove($budget);
        $this->em->flush();

        return $this->json(['message' => 'Budget supprimé'], Response::HTTP_OK);
    }
}

