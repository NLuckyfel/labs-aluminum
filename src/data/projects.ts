export interface Project {
  id: string;
  title: string;
  status: 'Active' | 'In-Progress' | 'Completed' | 'On Hold';
  category: string;
  dueDate: string;
  img?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'The Helix Staircase',
    status: 'In-Progress',
    category: 'Residential',
    dueDate: '2023-12-01',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq4VvHsOdfHADajk5fU3GJjB1Qw4MSNU13AnyyuWmpqLDw5-V7ZXPYnzswABcLxZv3dXq994tHlV-vRwedELaQleDPec-9AT9VlYaXQNZHp-I7Mw3wQSCS7StaxKqbKxw09IUermlzN7y-YbX7dQY63MjHaePV8TI_hxkI4yj2bD6gKiJyH2o313mcJkKittvCluNUtHq1HKPOyNX08uqr_JDVRT9dZnZBNRCpQP7Umc8ZQ9nZX0jQuYgh-VxClXTCnR1sx6nyhB0',
  },
  {
    id: '2',
    title: 'Skyline Framework',
    status: 'Completed',
    category: 'Commercial',
    dueDate: '2023-10-15',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBironEDlYccY2F8Bro6XknnrvXt2LUDlw3dChuuvRoGLA4NwaiMmSjMis-5ZMvJ6sCmCxk8MI6wHPhGLMFUlLKWLDw177hn0R5VL3qDNQDfw9Hy9-BgOxWq5PvFAUgtf_3nwIbOh1dwWPEqT1JIgW8uXZOIwEi6a58yqsK4wqQGiDAVDndkstQpsKYtlsgpMG1_aLFbElGpeOZzxTZJj9oFo-Tw7vusbJWH4IANa6PwyYSGgS5SsCGOmoULqO4m6KFgUSX2DLGscA',
  },
  {
    id: '3',
    title: 'Precision Joints',
    status: 'Active',
    category: 'Detailing',
    dueDate: '2023-11-20',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZN7Jjv_-HfDAmE1RZ98IUOwva2ZPFPm_9nZBsfYHUDzr9JNbXB3K_0bChoJerLAmhqffc8ZScSGxBGYQhESPuH27h37DtMmKqJsxGTpIp3fz-IncIkBgqzKGA1V-bU_HtNtPv0B4miVskC4BDpu5YeNxsDgQ6GptcjfUvU6XrfZjcdrF19JQb-w76igCYSljcyhea_9lfPW1DAi8J8EFItzzud0zXHahemDHMngt7OnVtrnzxncZ-nDbMQiz5vqdOsgGfh3_HT7g',
  },
  {
    id: '4',
    title: 'Metro Facade System',
    status: 'Active',
    category: 'Architectural',
    dueDate: '2024-01-15',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYC8fvzBKjFB3IWOzhTBNiSt9C7KoATozDrfQYA57VlNNXBNyLixz2Q10zGafklZA7BrIX_CqgH7GLxAMsqGWi4xCf1c49h-HtGiGM_WoLiGvxRjkQrRxKKgfde_dkHHTktq4YG9QUDcqUG7-i6zNjJWIO2J0-xNIiK8BY8cCYbSWdQLngKT2AtXgRkYWv9zWcTAn6mEp-b78IiiW4Mt3YDexPBttpQLPCd-a61JcosiprZ-0a9v1S0DoyvvLWKIM-4LcuMJL3vXI',
  },
  {
    id: '5',
    title: 'Automated Parts',
    status: 'On Hold',
    category: 'Manufacturing',
    dueDate: '2023-12-10',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF-s8-pN-oUiIJZrsPHxiiWBXnpKLfou5_dHJa3yNoEhzNZhlMDS9waK5EzPHBV6YmJpRmiNAEDLKyLlX4ZbQ4349q7MzCFlbBwtbdTxURPaAE4AFVMU552TetmS9AZq2w9f64pRf6VBs42YZSfSp3o4lYECEk13eCtcDNuZC4RX1QqIULG-YfoiK1T9NuFZ510NaB37euOaTTfsRJ6qumoWSEth5010pzGVXwuE-IBZc7zDbD1I7O8OS39_FMSR-XQ-lgBuMA89Y',
  },
];
