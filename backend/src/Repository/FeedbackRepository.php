<?php

namespace App\Repository;

use App\Entity\Feedback;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class FeedbackRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Feedback::class);
    }

    public function getNoteMoyenneSatisfaction(): float
    {
        $result = $this->createQueryBuilder('f')
            ->select('AVG(f.noteSatisfaction) as moyenne')
            ->where('f.type = :type')
            ->andWhere('f.noteSatisfaction IS NOT NULL')
            ->setParameter('type', 'enquete')
            ->getQuery()
            ->getSingleScalarResult();
        
        return $result ? (float)$result : 0;
    }
}

