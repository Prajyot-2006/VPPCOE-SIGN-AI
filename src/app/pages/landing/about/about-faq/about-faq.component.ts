import {Component} from '@angular/core';
import {IonAccordion, IonAccordionGroup, IonItem, IonLabel} from '@ionic/angular/standalone';

@Component({
  selector: 'app-about-faq',
  templateUrl: './about-faq.component.html',
  styleUrls: ['./about-faq.component.scss'],
  imports: [IonAccordionGroup, IonAccordion, IonItem, IonLabel],
})
export class AboutFaqComponent {
  questions = [
    {
      question: 'What is VPPCOE Sign AI, and how does it work?',
      answer:
        'VPPCOE Sign AI is an AI-powered web application that translates spoken or written language into sign language in real time. It uses machine learning and computer vision techniques to improve communication between Deaf and hearing individuals.',
    },
    {
      question: 'How does VPPCOE Sign AI improve accessibility?',
      answer:
        'VPPCOE Sign AI helps make communication more accessible by providing real-time sign language translation, allowing users to better communicate with people who use sign language.',
    },
    {
      question: 'What languages does VPPCOE Sign AI support?',
      answer:
        'VPPCOE Sign AI supports multiple spoken and sign languages. The supported languages depend on the available translation models integrated into the application.',
    },
    {
      question: 'How do I use VPPCOE Sign AI?',
      answer:
        'Simply enter text or use the available input methods, choose the source and target languages, and the application will generate the corresponding sign language translation.',
    },
    {
      question: 'What technologies are used in VPPCOE Sign AI?',
      answer:
        'This project is built using Angular, Ionic, TypeScript, AI-based sign language translation models, computer vision, and modern web technologies.',
    },
    {
      question: 'How can I contact the VPPCOE Sign AI team?',
      answer:
        'For project-related queries, feedback, or collaboration, contact us at vppcoesignai@gmail.com or visit our GitHub repository.',
    },
    {
      question: 'What are the key features of VPPCOE Sign AI?',
      answer: 'VPPCOE Sign AI provides several useful features:',
      steps: [
        'Real-time sign language translation.',
        'Support for multiple languages.',
        'AI-powered avatar animation.',
        'Modern and user-friendly interface.',
        'Web-based accessibility from any device.',
      ],
    },
  ];
}
