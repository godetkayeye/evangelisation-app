<?php

namespace App\Entity;

use App\Repository\EngagementRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: EngagementRepository::class)]
#[ORM\Table(name: 'engagements')]
class Engagement
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    #[Assert\NotBlank]
    private ?string $type = null; // reseaux_sociaux, newsletter, invitation

    #[ORM\Column(length: 255)]
    #[Assert\NotBlank]
    private ?string $plateforme = null; // Facebook, Instagram, Twitter, Email, etc.

    #[ORM\Column(type: Types::INTEGER, nullable: true)]
    private ?int $nombreVues = 0;

    #[ORM\Column(type: Types::INTEGER, nullable: true)]
    private ?int $nombreInteractions = 0;

    #[ORM\Column(type: Types::INTEGER, nullable: true)]
    private ?int $nombreInvitationsEnvoyees = 0;

    #[ORM\Column(type: Types::INTEGER, nullable: true)]
    private ?int $nombreReponses = 0;

    #[ORM\Column(type: Types::DECIMAL, precision: 5, scale: 2, nullable: true)]
    private ?string $tauxReponse = null; // Pourcentage

    #[ORM\Column(type: Types::DATE_MUTABLE)]
    #[Assert\NotBlank]
    private ?\DateTimeInterface $date = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $notes = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE)]
    private ?\DateTimeInterface $createdAt = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE, nullable: true)]
    private ?\DateTimeInterface $updatedAt = null;

    public function __construct()
    {
        $this->createdAt = new \DateTime();
        $this->date = new \DateTime();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getType(): ?string
    {
        return $this->type;
    }

    public function setType(string $type): self
    {
        $this->type = $type;
        return $this;
    }

    public function getPlateforme(): ?string
    {
        return $this->plateforme;
    }

    public function setPlateforme(string $plateforme): self
    {
        $this->plateforme = $plateforme;
        return $this;
    }

    public function getNombreVues(): ?int
    {
        return $this->nombreVues;
    }

    public function setNombreVues(?int $nombreVues): self
    {
        $this->nombreVues = $nombreVues;
        return $this;
    }

    public function getNombreInteractions(): ?int
    {
        return $this->nombreInteractions;
    }

    public function setNombreInteractions(?int $nombreInteractions): self
    {
        $this->nombreInteractions = $nombreInteractions;
        return $this;
    }

    public function getNombreInvitationsEnvoyees(): ?int
    {
        return $this->nombreInvitationsEnvoyees;
    }

    public function setNombreInvitationsEnvoyees(?int $nombreInvitationsEnvoyees): self
    {
        $this->nombreInvitationsEnvoyees = $nombreInvitationsEnvoyees;
        if ($nombreInvitationsEnvoyees > 0 && $this->nombreReponses !== null) {
            $this->tauxReponse = ($this->nombreReponses / $nombreInvitationsEnvoyees) * 100;
        }
        return $this;
    }

    public function getNombreReponses(): ?int
    {
        return $this->nombreReponses;
    }

    public function setNombreReponses(?int $nombreReponses): self
    {
        $this->nombreReponses = $nombreReponses;
        if ($this->nombreInvitationsEnvoyees > 0) {
            $this->tauxReponse = ($nombreReponses / $this->nombreInvitationsEnvoyees) * 100;
        }
        return $this;
    }

    public function getTauxReponse(): ?string
    {
        return $this->tauxReponse;
    }

    public function setTauxReponse(?string $tauxReponse): self
    {
        $this->tauxReponse = $tauxReponse;
        return $this;
    }

    public function getDate(): ?\DateTimeInterface
    {
        return $this->date;
    }

    public function setDate(\DateTimeInterface $date): self
    {
        $this->date = $date;
        return $this;
    }

    public function getNotes(): ?string
    {
        return $this->notes;
    }

    public function setNotes(?string $notes): self
    {
        $this->notes = $notes;
        return $this;
    }

    public function getCreatedAt(): ?\DateTimeInterface
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeInterface $createdAt): self
    {
        $this->createdAt = $createdAt;
        return $this;
    }

    public function getUpdatedAt(): ?\DateTimeInterface
    {
        return $this->updatedAt;
    }

    public function setUpdatedAt(?\DateTimeInterface $updatedAt): self
    {
        $this->updatedAt = $updatedAt;
        return $this;
    }
}

