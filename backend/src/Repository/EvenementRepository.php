<?php

namespace App\Repository;

use App\Entity\Evenement;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class EvenementRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Evenement::class);
    }

    public function findEvenementsAVenir(): array
    {
        return $this->createQueryBuilder('e')
            ->where('e.dateDebut >= :now')
            ->andWhere('e.statut != :annule')
            ->setParameter('now', new \DateTime())
            ->setParameter('annule', 'annule')
            ->orderBy('e.dateDebut', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findEvenementsPasses(): array
    {
        return $this->createQueryBuilder('e')
            ->where('e.dateDebut < :now')
            ->orWhere('e.statut = :termine')
            ->setParameter('now', new \DateTime())
            ->setParameter('termine', 'termine')
            ->orderBy('e.dateDebut', 'DESC')
            ->getQuery()
            ->getResult();
    }
}

