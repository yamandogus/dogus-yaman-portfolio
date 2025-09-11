'use client'
import { Card, CardHeader, CardBody, CardFooter, Button, Image, Modal, ModalContent, ModalBody } from "@nextui-org/react"
import Link from "next/link"
import { useState } from "react"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  imageUrl: string
}

export default function ProjectCard({ 
  title, 
  description, 
  technologies, 
  liveUrl, 
  githubUrl,
  imageUrl 
}: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleImageClick = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }
  return (
    <>
      <Card 
        className="w-full bg-gray-100 border-2 border-gray-400 hover:border-gray-300 hover:shadow-lg duration-300 transition ease-in-out"
        shadow="none"
      >
        <CardHeader className="p-0">
          <div className="w-full h-48 overflow-hidden rounded-t-lg">
            <Image
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-all duration-300"
              onClick={handleImageClick}
            />
          </div>
        </CardHeader>
      <CardBody>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Technologies:</h4>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span 
                key={tech}
                className="bg-gray-100 px-2 py-1 bg-gray-300 rounded-md text-sm cursor-pointer hover:rotate-6 duration-300 transition ease-in-out"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </CardBody>
      <CardFooter className="flex gap-2">
        {liveUrl && (
          <Button 
            as={Link}
            href={liveUrl}
            target="_blank"
            className="bg-black text-white hover:border-white duration-300 transition all"
          >
            Live Demo
          </Button>
        )}
        {githubUrl && (
          <Button 
            as={Link}
            href={githubUrl}
            target="_blank"
            variant="bordered"
            className="hover:border-black duration-300 transition ease-in-out"
          >
            View Code
          </Button>
        )}
      </CardFooter>
    </Card>

    {/* Modal for full-size image */}
    <Modal 
      isOpen={isModalOpen} 
      onClose={closeModal}
      size="5xl"
      classNames={{
        body: "p-0",
        base: "bg-transparent shadow-none",
        backdrop: "bg-black/80"
      }}
    >
      <ModalContent>
        <ModalBody>
          <div className="relative">
            <Image
              src={imageUrl}
              alt={title}
              className="w-full h-auto max-h-[90vh] object-contain"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  </>
  )
}
