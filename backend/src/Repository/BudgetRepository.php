<?php

namespace App\Repository;

use App\Entity\Budget;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class BudgetRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Budget::class);
    }

    public function getTotalBudgetPrevu(string $type = null): float
    {
        $qb = $this->createQueryBuilder('b')
            ->select('SUM(b.montant) as total');
        
        if ($type) {
            $qb->where('b.type = :type')
               ->setParameter('type', $type);
        }
        
        $result = $qb->getQuery()->getSingleScalarResult();
        return $result ? (float)$result : 0;
    }

    public function getTotalDepensesReelles(): float
    {
        $result = $this->createQueryBuilder('b')
            ->select('SUM(b.montantReel) as total')
            ->where('b.type = :type')
            ->andWhere('b.montantReel IS NOT NULL')
            ->setParameter('type', 'depense')
            ->getQuery()
            ->getSingleScalarResult();
        
        return $result ? (float)$result : 0;
    }

    public function getTotalCampagnes(): float
    {
        $result = $this->createQueryBuilder('b')
            ->select('SUM(b.montant) as total')
            ->where('b.type = :type')
            ->setParameter('type', 'campagne')
            ->getQuery()
            ->getSingleScalarResult();
        
        return $result ? (float)$result : 0;
    }
}

