<?php

namespace App\Controller;

use App\Repository\MembreRepository;
use App\Repository\EvenementRepository;
use App\Repository\EngagementRepository;
use App\Repository\BudgetRepository;
use App\Repository\FeedbackRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/kpi', name: 'api_kpi_')]
class KpiController extends AbstractController
{
    #[Route('', name: 'dashboard', methods: ['GET'])]
    public function dashboard(
        MembreRepository $membreRepo,
        EvenementRepository $evenementRepo,
        EngagementRepository $engagementRepo,
        BudgetRepository $budgetRepo,
        FeedbackRepository $feedbackRepo
    ): JsonResponse {
        $dateDebut = new \DateTime('-30 days');
        $dateFin = new \DateTime();

        // Membres
        $nouveauxMembres = $membreRepo->countNouveauxMembres($dateDebut, $dateFin);
        $totalMembres = $membreRepo->count([]);
        $membresActifs = $membreRepo->countMembresActifs();
        $tauxFidelisation = $membreRepo->calculerTauxFidelisation();

        // Événements
        $evenementsAVenir = count($evenementRepo->findEvenementsAVenir());
        $evenementsPasses = count($evenementRepo->findEvenementsPasses());
        $totalEvenements = $evenementRepo->count([]);

        // Engagement
        $tauxReponseMoyen = $engagementRepo->getTauxReponseMoyen();

        // Budget
        $totalBudgetPrevu = $budgetRepo->getTotalBudgetPrevu('depense');
        $totalDepensesReelles = $budgetRepo->getTotalDepensesReelles();
        $totalCampagnes = $budgetRepo->getTotalCampagnes();

        // Satisfaction
        $noteMoyenneSatisfaction = $feedbackRepo->getNoteMoyenneSatisfaction();

        return $this->json([
            'membres' => [
                'nouveauxMembres' => $nouveauxMembres,
                'totalMembres' => $totalMembres,
                'membresActifs' => $membresActifs,
                'tauxFidelisation' => round($tauxFidelisation, 2)
            ],
            'evenements' => [
                'aVenir' => $evenementsAVenir,
                'passes' => $evenementsPasses,
                'total' => $totalEvenements
            ],
            'engagement' => [
                'tauxReponseMoyen' => round($tauxReponseMoyen, 2)
            ],
            'budget' => [
                'totalBudgetPrevu' => (float)$totalBudgetPrevu,
                'totalDepensesReelles' => (float)$totalDepensesReelles,
                'totalCampagnes' => (float)$totalCampagnes,
                'ecart' => (float)$totalBudgetPrevu - (float)$totalDepensesReelles
            ],
            'satisfaction' => [
                'noteMoyenne' => round($noteMoyenneSatisfaction, 2)
            ]
        ], Response::HTTP_OK);
    }
}

