import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Rachana Priyadarshini Pattnaik';
  name = 'Rachana Priyadarshini Pattnaik';
  role = 'Corporate Trainer | Leadership Facilitator | Career Readiness Coach';
  heroTitle = 'Empowering students, women, and professionals to lead with confidence';
  heroSubtitle = 'I design practical, engaging learning experiences that help learners transition from academic environments into thriving workplaces.';
  heroImage = 'https://st2.depositphotos.com/1441511/9157/i/450/depositphotos_91576128-stock-photo-business-woman-holding-a-tablet.jpg';
  stats = [
    { icon: '🧭', label: 'Years of Experience', value: '16+' },
    { icon: '🎓', label: 'Training Sessions', value: '100+' },
    { icon: '👥', label: 'Participants Impacted', value: '5000+' },
    { icon: '📍', label: 'Based in', value: 'Bhubaneswar, Odisha' }
  ];
  whatIDo = 'I design and deliver practical, engaging, and result-oriented training programs that help individuals and teams unlock their true potential.';
  services = [
    { icon: '📈', title: 'Leadership Development' },
    { icon: '💬', title: 'Communication & Soft Skills' },
    { icon: '⚡', title: 'Performance & Productivity' },
    { icon: '🚀', title: 'Career Readiness & Employability' },
    { icon: '♀️', title: 'Women Returnship & Empowerment' }
  ];
  programs = [
    {
      icon: '👔',
      title: 'For Corporates',
      subtitle: 'From Manager to Leader',
      description: 'Lead teams confidently without burnout',
      bullets: [
        'Shift from Door to Leader Mindset',
        'Effective Communication & Trust Building',
        'Delegation & Accountability',
        'Managing Performance & Difficult Conversations',
        'Leading with Emotional Intelligence',
        'Avoiding Burnout & Building Resilient Teams'
      ],
      outcome: 'Stronger Leaders | High Performing Teams | Reduced Stress'
    },
    {
      icon: '🎓',
      title: 'For Colleges (B.Tech Final Year)',
      subtitle: 'Campus to Corporate: Job Readiness Bootcamp',
      description: 'From Campus to Confidence',
      bullets: [
        'Industry Expectations vs College Reality',
        'Communication for Interviews',
        'Confidence & Body Language',
        'Workplace Basics for Freshers',
        'Problem Solving & Thinking Skills',
        'Mock Interviews with Feedback'
      ],
      outcome: 'Job Ready Students | Better Placements | Confident Future'
    }
  ];
  approach = [
    { title: 'Practical', label: 'Real-life examples & industry insights' },
    { title: 'Relevant', label: 'Tools you can apply immediately' },
    { title: 'Engaging', label: 'Interactive activities & discussions' },
    { title: 'Result-Oriented', label: 'Focus on measurable behavior change' }
  ];
  methodology = [
    { icon: '🗣️', text: 'Interactive Sessions' },
    { icon: '🎭', text: 'Role Plays & Simulations' },
    { icon: '📘', text: 'Case Studies' },
    { icon: '🧠', text: 'Group Discussions' },
    { icon: '✅', text: 'Actionable Takeaways' }
  ];
  deliveryFormats = [
    { icon: '🏫', text: 'Instructor-Led Workshops (On-site)' },
    { icon: '💻', text: 'Virtual Training (Live Online)' },
    { icon: '🛠️', text: 'Customized Programs (As per Requirement)' },
    { icon: '⏱️', text: 'Half-Day, Full-Day & Multi-Day Programs' }
  ];
  audiences = [
    { icon: '👔', text: 'Corporate Professionals & Managers' },
    { icon: '🎓', text: 'Engineering & MBA Students' },
    { icon: '🏫', text: 'Colleges, Institutes & Universities' },
    { icon: '♀️', text: 'Women Professionals (Returnship)' },
    { icon: '👥', text: 'Teams & Departments' }
  ];
  outcomes = [
    { icon: '📈', text: 'Improved Leadership & Communication' },
    { icon: '⚡', text: 'Higher Productivity & Performance' },
    { icon: '🤝', text: 'Better Collaboration & Team Engagement' },
    { icon: '🌟', text: 'Increased Confidence & Job Readiness' },
    { icon: '📌', text: 'Sustainable Growth & Long-term Impact' }
  ];
  partnerReasons = [
    { icon: '⏳', text: '16+ years of real industry experience' },
    { icon: '🧩', text: 'Practical, engaging & customized training' },
    { icon: '🔗', text: 'Strong connect with professionals & students' },
    { icon: '🎯', text: 'Focus on real-world application & impact' },
    { icon: '🤝', text: 'Committed to your success' }
  ];
  contactEmail = 'xxxxxxx@xxxx.com';
  contactPhone = 'XXXX';
}
