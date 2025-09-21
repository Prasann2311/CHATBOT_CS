// This file contains the quiz questions data
const questions = [
  {
    question: "1. What does 'phishing' typically involve?",
    options: [
      "A. Blocking unauthorized access",
      "B. Deceptive emails to steal data",
      "C. Encrypting files",
      "D. Installing antivirus software"
    ],
    answer: 1,
    explanation: "Phishing is a cyber attack that uses disguised email as a weapon. The goal is to trick the email recipient into believing that the message is something they want or need and to click a link or download an attachment."
  },
  {
    question: "2. What is the primary role of a firewall?",
    options: [
      "A. Monitor network speed",
      "B. Encrypt all data traffic",
      "C. Block unauthorized access",
      "D. Manage passwords"
    ],
    answer: 2,
    explanation: "A firewall is a network security device that monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on a defined set of security rules."
  },
  {
    question: "3. What does VPN stand for?",
    options: [
      "A. Virtual Private Network",
      "B. Verified Protection Node",
      "C. Virtual Protocol Network",
      "D. Verified Private Node"
    ],
    answer: 0,
    explanation: "VPN stands for Virtual Private Network. It extends a private network across a public network, enabling users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network."
  },
  {
    question: "4. Which of these is considered the strongest authentication method?",
    options: [
      "A. Password only",
      "B. Password and security question",
      "C. Biometric verification",
      "D. Multi-factor authentication"
    ],
    answer: 3,
    explanation: "Multi-factor authentication (MFA) is considered the strongest because it requires two or more verification factors, which decreases the likelihood of a successful cyber attack."
  },
  {
    question: "5. What is ransomware?",
    options: [
      "A. Software that protects against viruses",
      "B. Malicious software that encrypts files for ransom",
      "C. A type of firewall",
      "D. Secure backup software"
    ],
    answer: 1,
    explanation: "Ransomware is a type of malicious software designed to block access to a computer system until a sum of money is paid. It typically encrypts the victim's files and demands payment for the decryption key."
  },
  {
    question: "6. What does DDoS stand for?",
    options: [
      "A. Data Denial of Service",
      "B. Distributed Denial of Service",
      "C. Direct Denial of Service",
      "D. Digital Denial of Service"
    ],
    answer: 1,
    explanation: "DDoS stands for Distributed Denial of Service. It's a malicious attempt to disrupt normal traffic of a targeted server, service or network by overwhelming the target or its surrounding infrastructure with a flood of Internet traffic."
  },
  {
    question: "7. What is the purpose of encryption?",
    options: [
      "A. To speed up data transmission",
      "B. To compress data for storage",
      "C. To convert data into a secure code",
      "D. To backup data automatically"
    ],
    answer: 2,
    explanation: "Encryption is the process of converting information or data into a code, especially to prevent unauthorized access. It helps protect the confidentiality of digital data stored on computer systems or transmitted via the internet."
  },
  {
    question: "8. What is social engineering in cybersecurity?",
    options: [
      "A. Designing user-friendly security software",
      "B. Manipulating people to reveal confidential information",
      "C. Engineering social media platforms",
      "D. Creating security policies for organizations"
    ],
    answer: 1,
    explanation: "Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. It's a type of confidence trick for the purpose of information gathering, fraud, or system access."
  },
  {
    question: "9. What is a zero-day vulnerability?",
    options: [
      "A. A vulnerability that has been known for zero days",
      "B. A security hole that has no patch available",
      "C. A vulnerability that only appears at midnight",
      "D. A security flaw that affects zero systems"
    ],
    answer: 1,
    explanation: "A zero-day vulnerability is a software vulnerability that is unknown to, or unaddressed by, those who should be interested in mitigating the vulnerability (including the vendor). Until the vulnerability is mitigated, hackers can exploit it to adversely affect computer programs, data, additional computers or a network."
  },
  {
    question: "10. What is the principle of least privilege?",
    options: [
      "A. Giving users as many privileges as possible",
      "B. Restricting user access to only what is necessary",
      "C. Privileging the least experienced users",
      "D. Making privileges difficult to obtain"
    ],
    answer: 1,
    explanation: "The principle of least privilege (PoLP) is a computer security concept in which a user is given the minimum levels of access necessary to complete his/her job functions. This limits the potential damage from accidents, errors, or unauthorized use of system resources."
  }
];

// Knowledge base for the chatbot
const knowledgeBase = [
  {
    question: "What is cybersecurity?",
    response: "Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money from users; or interrupting normal business processes.",
    keywords: "cybersecurity, definition, basics"
  },
  {
    question: "What is a firewall?",
    response: "A firewall is a network security device that monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on a defined set of security rules. Firewalls have been a first line of defense in network security for over 25 years.",
    keywords: "firewall, network security, traffic control"
  },
  {
    question: "What is malware?",
    response: "Malware is any software intentionally designed to cause damage to a computer, server, client, or computer network. Various types of malware include viruses, worms, Trojan horses, ransomware, spyware, adware, and scareware.",
    keywords: "malware, viruses, ransomware, spyware"
  },
  {
    question: "What is phishing?",
    response: "Phishing is a type of social engineering attack often used to steal user data, including login credentials and credit card numbers. It occurs when an attacker, masquerading as a trusted entity, tricks a victim into opening an email, instant message, or text message.",
    keywords: "phishing, social engineering, email security"
  },
  {
    question: "What is encryption?",
    response: "Encryption is the process of converting information or data into a code, especially to prevent unauthorized access. It uses algorithms to scramble data into an unreadable format that can only be deciphered with a decryption key.",
    keywords: "encryption, cryptography, data protection"
  },
  {
    question: "What is two-factor authentication?",
    response: "Two-factor authentication (2FA) is a security process in which users provide two different authentication factors to verify themselves. This process is done to better protect both the user's credentials and the resources the user can access.",
    keywords: "2fa, two factor authentication, security"
  },
  {
    question: "What is a VPN?",
    response: "A Virtual Private Network (VPN) extends a private network across a public network, enabling users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network.",
    keywords: "vpn, virtual private network, privacy"
  },
  {
    question: "What is a DDoS attack?",
    response: "A Distributed Denial-of-Service (DDoS) attack is a malicious attempt to disrupt normal traffic of a targeted server, service or network by overwhelming the target or its surrounding infrastructure with a flood of Internet traffic.",
    keywords: "ddos, denial of service, attack"
  },
  {
    question: "What is a data breach?",
    response: "A data breach is a security incident in which information is accessed without authorization. Data breaches can hurt businesses and consumers in a variety of ways, and they are a growing concern for corporations.",
    keywords: "data breach, security incident, unauthorized access"
  },
  {
    question: "How to create a strong password?",
    response: "A strong password should be long (at least 12 characters), complex (mix of uppercase, lowercase, numbers, and symbols), and unique (not used for other accounts). Consider using a passphrase or password manager for better security.",
    keywords: "password, strong password, security"
  },
  {
    question: "What is multi-factor authentication?",
    response: "Multi-factor authentication (MFA) is a security system that requires more than one method of authentication from independent categories of credentials to verify the user's identity for a login or other transaction.",
    keywords: "mfa, multi factor authentication, security"
  },
  {
    question: "What is social engineering?",
    response: "Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. It's a type of confidence trick for the purpose of information gathering, fraud, or system access.",
    keywords: "social engineering, manipulation, security"
  },
  {
    question: "What is ransomware?",
    response: "Ransomware is a type of malicious software designed to block access to a computer system until a sum of money is paid. Modern ransomware attacks often encrypt the victim's files, making them inaccessible without the decryption key.",
    keywords: "ransomware, malware, encryption"
  },
  {
    question: "What is a zero-day vulnerability?",
    response: "A zero-day vulnerability is a software vulnerability that is unknown to, or unaddressed by, those who should be interested in mitigating the vulnerability. Hackers can exploit zero-day vulnerabilities before developers have a chance to fix them.",
    keywords: "zero day, vulnerability, exploit"
  },
  {
    question: "What is antivirus software?",
    response: "Antivirus software is a program designed to prevent, detect, and remove malware from computers and systems. It uses various methods to identify malicious software, including signature-based detection and heuristic analysis.",
    keywords: "antivirus, malware protection, security software"
  }
];