<?php

namespace App\Repository;

use App\Entity\Engagement;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class EngagementRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Engagement::class);
    }

    public function getTauxReponseMoyen(): float
    {
        $result = $this->createQueryBuilder('e')
            ->select('AVG(e.tauxReponse) as moyenne')
            ->where('e.tauxReponse IS NOT NULL')
            ->getQuery()
            ->getSingleScalarResult();
        
        return $result ? (float)$result : 0;
    }
}

