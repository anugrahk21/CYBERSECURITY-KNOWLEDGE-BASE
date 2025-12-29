import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Anugrah's Cyber Vault",
  description: "Personal Cybersecurity Knowledge Base & Second Brain",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Web Security', link: '/01-web-security/sql-injection' },
      { text: 'Roadmap', link: '/00-roadmap/' }
    ],

    sidebar: [
      {
        text: '00 - Start Here',
        items: [
          { text: 'Learning Roadmap', link: '/00-roadmap/' },
        ]
      },
      {
        text: '01 - Web Security',
        items: [
          { text: 'SQL Injection', link: '/01-web-security/sql-injection' },
          // Add more files here as you create them
        ]
      },
      {
        text: '02 - Network Security',
        items: [
           // { text: 'OSI Model', link: '/02-network-security/osi-model' }
        ]
      },
      {
        text: '03 - Tools & Lab',
        items: [
           // { text: 'Burp Suite Setup', link: '/03-tools/burp-suite' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/anugrahk21/CYBERSECURITY-KNOWLEDGE-BASE' }
    ],

    footer: {
      message: 'Built with VitePress. Learning one exploit at a time.',
      copyright: 'Copyright © 2024 Anugrah'
    },
    
    search: {
      provider: 'local'
    }
  }
})
