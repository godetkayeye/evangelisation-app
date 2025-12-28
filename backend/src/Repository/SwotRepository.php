<?php

namespace App\Repository;

use App\Entity\Swot;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class SwotRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Swot::class);
    }

    public function findByCategorie(string $categorie): array
    {
        return $this->createQueryBuilder('s')
            ->where('s.categorie = :categorie')
            ->setParameter('categorie', $categorie)
            ->orderBy('s.priorite', 'DESC')
            ->getQuery()
            ->getResult();
    }
}

