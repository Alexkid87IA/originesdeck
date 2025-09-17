'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button/Button';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.info}>
            <h2 className={styles.title}>Contactez-nous</h2>
            <p className={styles.description}>
              Prêt à investir dans l'avenir du contenu digital ? 
              Notre équipe vous accompagne dans votre projet d'investissement.
            </p>
            
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <strong>Email</strong>
                <span>contact@origines-media.fr</span>
              </div>
              <div className={styles.contactItem}>
                <strong>Téléphone</strong>
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className={styles.contactItem}>
                <strong>Adresse</strong>
                <span>123 rue de l'Innovation<br />75001 Paris, France</span>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="company">Entreprise (optionnel)</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>
            
            <Button type="submit" variant="primary" size="large">
              Envoyer le message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}