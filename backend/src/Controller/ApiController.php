<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api', name: 'api_')]
class ApiController extends AbstractController
{
    #[Route('', name: 'index', methods: ['GET'])]
    public function index(): JsonResponse
    {
        return $this->json([
            'message' => 'API du Département d\'Évangélisation',
            'version' => '1.0.0',
            'endpoints' => [
                'membres' => '/api/membres',
                'evenements' => '/api/evenements',
                'formations' => '/api/formations',
                'budgets' => '/api/budgets',
                'feedbacks' => '/api/feedbacks',
                'swot' => '/api/swot',
                'engagements' => '/api/engagements',
                'ressources' => '/api/ressources',
                'kpi' => '/api/kpi'
            ]
        ]);
    }
}

