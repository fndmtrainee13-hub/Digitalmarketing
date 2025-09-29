import React from 'react'
import { Card } from './ui/Card'
import { Badge } from './ui/Badge'
import { ExternalLink, GraduationCap } from 'lucide-react'

const certifications = [
  {
    id: "1",
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    year: "2024",
    link: "https://www.credly.com/org/ibm/badge/data-science-professional-certificate",
    badgeImg: "https://images.credly.com/images/0ebd1b7a-6d1b-4dce-8b5d-1b5b0a9f2c7c/Data_Science_Professional_Certificate.png"
  },
  {
    id: "2",
    title: "Google Analytics Certification",
    issuer: "Google",
    year: "2023",
    link: "https://skillshop.exceedlms.com/student/award/wkL6eKzKLh8b9U3u",
    badgeImg: "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?w=120&h=120&fit=facearea&facepad=2"
  },
  {
    id: "3",
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
    link: "",
    badgeImg: "https://images.unsplash.com/photo-1465101178521-c1a9136a0a44?w=120&h=120&fit=facearea"
  }
];

export const CertificationsGrid: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {certifications.map((cert) => (
      <Card key={cert.id} className="flex flex-col items-center gap-2 glass">
        <div className="w-16 h-16 rounded-full border-2 border-accent shadow-neon overflow-hidden mb-1">
          <img
            src={cert.badgeImg}
            alt={cert.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={e => (e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23333'/%3E%3Ctext x='32' y='36' font-family='Arial' font-size='14' fill='white' text-anchor='middle'%3ECert%3C/text%3E%3C/svg%3E")}
          />
        </div>
        <div className="font-grotesk font-bold text-accent text-center">{cert.title}</div>
        <div className="flex items-center gap-1 text-secondary text-sm">
          <GraduationCap size={16} className="text-accent2" /> {cert.issuer}
        </div>
        <Badge color="secondary">{cert.year}</Badge>
        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-accent2 hover:text-highlight flex items-center gap-1 text-xs font-medium"
          >
            View Certificate <ExternalLink size={14} />
          </a>
        )}
      </Card>
    ))}
  </div>
);