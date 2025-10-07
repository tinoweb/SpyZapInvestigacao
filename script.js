// SpyZap - Investigação Digital Profissional
document.addEventListener('DOMContentLoaded', function() {
    const root = document.getElementById('root');
    
    // Componente principal da aplicação
    function App() {
        return `
            <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                ${Header()}
                ${HeroSection()}
                ${FeaturesSection()}
                ${HowItWorksSection()}
                ${TestimonialsSection()}
                ${PricingSection()}
                ${CTASection()}
                ${Footer()}
            </div>
        `;
    }
    
    // Header/Navbar
    function Header() {
        return `
            <header class="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
                <div class="container mx-auto px-4 py-4">
                    <nav class="flex items-center justify-between">
                        <div class="flex items-center space-x-2">
                            <div class="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                                <span class="text-white font-bold text-sm">S</span>
                            </div>
                            <span class="text-xl font-bold text-gradient">SpyZap</span>
                        </div>
                        
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="#features" class="text-gray-300 hover:text-white transition-colors">Recursos</a>
                            <a href="#how-it-works" class="text-gray-300 hover:text-white transition-colors">Como Funciona</a>
                            <a href="#pricing" class="text-gray-300 hover:text-white transition-colors">Preços</a>
                            <a href="#testimonials" class="text-gray-300 hover:text-white transition-colors">Depoimentos</a>
                        </div>
                        
                        <div class="flex items-center space-x-4"></div>
                    </nav>
                </div>
            </header>
        `;
    }
    
    // Seção Hero
    function HeroSection() {
        return `
            <section class="pt-24 pb-16 px-4">
                <div class="container mx-auto text-center">
                    <div class="max-w-4xl mx-auto animate-fade-in">
                        <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Pronto para descobrir a&nbsp;verdade?
                        </h1>
                        
                        <p class="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                            Descubra mensagens, fotos e localizações com nossa ferramenta de detetive digital. 
                            <span class="text-green-400 font-semibold">100% invisível e discreto.</span>
                        </p>
                        
                        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <button class="btn-hero px-8 py-4 rounded-xl text-lg font-semibold">
                                Testar Grátis
                            </button>
                            
                            <button class="btn-secondary-hero px-8 py-4 rounded-xl text-lg font-semibold">
                                Comprar por R$ 27,90
                            </button>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center max-w-3xl mx-auto">
                            <div class="animate-float">
                                <div class="text-2xl font-bold text-green-400">100% Seguro</div>
                            </div>
                            <div class="animate-float" style="animation-delay: 0.15s">
                                <div class="text-2xl font-bold text-blue-400">Dados Criptografados</div>
                            </div>
                            <div class="animate-float" style="animation-delay: 0.3s">
                                <div class="text-2xl font-bold text-yellow-400">Totalmente Discreto</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Seção de Recursos
    function FeaturesSection() {
        return `
            <section id="features" class="py-16 px-4 bg-gray-800/50">
                <div class="container mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold mb-4">
                            Recursos <span class="text-gradient">Avançados</span>
                        </h2>
                        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                            Tecnologia de ponta para investigação digital completa e discreta
                        </p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${FeatureCard({
                            icon: '👁️',
                            title: 'Monitoramento Invisível',
                            description: 'Rastreamento 100% discreto sem deixar rastros ou notificações'
                        })}
                        
                        ${FeatureCard({
                            icon: '💬',
                            title: 'Mensagens Completas',
                            description: 'Acesso a todas as conversas do WhatsApp, Telegram e redes sociais'
                        })}
                        
                        ${FeatureCard({
                            icon: '📍',
                            title: 'Localização em Tempo Real',
                            description: 'GPS preciso com histórico de localizações visitadas'
                        })}
                        
                        ${FeatureCard({
                            icon: '📱',
                            title: 'Acesso Remoto',
                            description: 'Controle total do dispositivo à distância sem detecção'
                        })}
                        
                        ${FeatureCard({
                            icon: '🔒',
                            title: 'Segurança Máxima',
                            description: 'Criptografia militar e proteção de dados garantida'
                        })}
                        
                        ${FeatureCard({
                            icon: '📊',
                            title: 'Relatórios Detalhados',
                            description: 'Análises completas com gráficos e estatísticas avançadas'
                        })}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Componente de Card de Recurso
    function FeatureCard({icon, title, description}) {
        return `
            <div class="card-hover bg-gray-900/50 p-6 rounded-2xl border border-gray-700 tech-glow">
                <div class="text-4xl mb-4">${icon}</div>
                <h3 class="text-xl font-bold mb-3 text-white">${title}</h3>
                <p class="text-gray-400 leading-relaxed">${description}</p>
            </div>
        `;
    }
    
    // Seção Como Funciona
    function HowItWorksSection() {
        return `
            <section id="how-it-works" class="py-16 px-4">
                <div class="container mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold mb-4">
                            Como <span class="text-gradient">Funciona</span>
                        </h2>
                        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                            Processo simples e rápido para começar sua investigação
                        </p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        ${StepCard({
                            step: '01',
                            title: 'Cadastro Rápido',
                            description: 'Crie sua conta em menos de 2 minutos com dados básicos'
                        })}
                        
                        ${StepCard({
                            step: '02',
                            title: 'Configuração',
                            description: 'Configure o dispositivo alvo seguindo nosso guia passo a passo'
                        })}
                        
                        ${StepCard({
                            step: '03',
                            title: 'Monitoramento',
                            description: 'Acesse dados em tempo real através do painel de controle'
                        })}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Componente de Card de Passo
    function StepCard({step, title, description}) {
        return `
            <div class="text-center">
                <div class="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                    ${step}
                </div>
                <h3 class="text-2xl font-bold mb-4 text-white">${title}</h3>
                <p class="text-gray-400 leading-relaxed">${description}</p>
            </div>
        `;
    }
    
    // Seção de Depoimentos
    function TestimonialsSection() {
        return `
            <section id="testimonials" class="py-16 px-4 bg-gray-800/50">
                <div class="container mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold mb-4">
                            O que dizem nossos <span class="text-gradient">clientes</span>
                        </h2>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${TestimonialCard({
                            name: 'Maria Silva',
                            role: 'Mãe de Família',
                            content: 'Descobri que minha filha estava sendo assediada online. O SpyZap me ajudou a protegê-la.',
                            rating: 5
                        })}
                        
                        ${TestimonialCard({
                            name: 'João Santos',
                            role: 'Empresário',
                            content: 'Identifiquei vazamento de informações da empresa. Ferramenta essencial para segurança corporativa.',
                            rating: 5
                        })}
                        
                        ${TestimonialCard({
                            name: 'Ana Costa',
                            role: 'Advogada',
                            content: 'Uso profissionalmente para casos de investigação. Resultados precisos e confiáveis.',
                            rating: 5
                        })}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Componente de Card de Depoimento
    function TestimonialCard({name, role, content, rating}) {
        const stars = '⭐'.repeat(rating);
        return `
            <div class="bg-gray-900/50 p-6 rounded-2xl border border-gray-700">
                <div class="mb-4">${stars}</div>
                <p class="text-gray-300 mb-6 italic">"${content}"</p>
                <div>
                    <div class="font-bold text-white">${name}</div>
                    <div class="text-gray-400 text-sm">${role}</div>
                </div>
            </div>
        `;
    }
    
    // Seção de Preços
    function PricingSection() {
        return `
            <section id="pricing" class="py-16 px-4">
                <div class="container mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold mb-4">
                            Planos e <span class="text-gradient">Preços</span>
                        </h2>
                        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                            Escolha o plano ideal para suas necessidades de investigação
                        </p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        ${PricingCard({
                            name: 'Gratuito',
                            price: 'R$ 0,00',
                            period: '',
                            features: [
                                'Acesso limitado',
                                'Demonstração de recursos',
                                'Sem necessidade de cartão'
                            ],
                            popular: false
                        })}
                        
                        ${PricingCard({
                            name: 'Completo',
                            price: 'R$ 27,90',
                            period: '',
                            features: [
                                'Acesso total a todos os recursos',
                                'Atualizações e suporte',
                                'Configuração guiada'
                            ],
                            popular: true
                        })}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Componente de Card de Preço
    function PricingCard({name, price, period, features, popular}) {
        const popularBadge = popular ? `
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span class="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    MAIS POPULAR
                </span>
            </div>
        ` : '';
        
        const cardClass = popular ? 'border-green-400 tech-glow' : 'border-gray-700';
        
        return `
            <div class="relative bg-gray-900/50 p-8 rounded-2xl border ${cardClass}">
                ${popularBadge}
                <div class="text-center mb-8">
                    <h3 class="text-2xl font-bold text-white mb-2">${name}</h3>
                    <div class="text-4xl font-bold text-gradient mb-2">${price}</div>
                    <div class="text-gray-400">${period}</div>
                </div>
                
                <ul class="space-y-4 mb-8">
                    ${features.map(feature => `
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span class="text-gray-300">${feature}</span>
                        </li>
                    `).join('')}
                </ul>
                
                <button class="${popular ? 'btn-hero' : 'btn-secondary-hero'} w-full py-3 rounded-xl font-semibold">
                    Escolher Plano
                </button>
            </div>
        `;
    }
    
    // Seção CTA
    function CTASection() {
        return `
            <section class="py-16 px-4 bg-gradient-to-r from-green-900/20 to-blue-900/20">
                <div class="container mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-bold mb-6">
                        Pronto para começar sua <span class="text-gradient">investigação</span>?
                    </h2>
                    <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Junte-se a milhares de usuários que já descobriram a verdade com o SpyZap
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button class="btn-hero px-8 py-4 rounded-xl text-lg font-semibold">
                            Teste Grátis por 7 Dias
                        </button>
                        <div class="text-gray-400 text-sm">
                            ✓ Sem cartão de crédito ✓ Cancelamento gratuito
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Footer
    function Footer() {
        return `
            <footer class="bg-gray-900 py-12 px-4 border-t border-gray-800">
                <div class="container mx-auto">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div class="flex items-center space-x-2 mb-4">
                                <div class="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                                    <span class="text-white font-bold text-sm">S</span>
                                </div>
                                <span class="text-xl font-bold text-gradient">SpyZap</span>
                            </div>
                            <p class="text-gray-400 mb-4">
                                Investigação digital profissional com tecnologia de ponta e máxima discrição.
                            </p>
                        </div>
                        
                        <div>
                            <h4 class="font-bold text-white mb-4">Produto</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="#" class="hover:text-white transition-colors">Recursos</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">Preços</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">Demonstração</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 class="font-bold text-white mb-4">Suporte</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="#" class="hover:text-white transition-colors">Central de Ajuda</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">Contato</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h4 class="font-bold text-white mb-4">Legal</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="#" class="hover:text-white transition-colors">Privacidade</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">Termos</a></li>
                                <li><a href="#" class="hover:text-white transition-colors">Cookies</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 space-y-2">
                        <p>&copy; 2024 SpyZap. Ferramenta profissional de investigação digital.</p>
                        <p>Use apenas conforme as leis locais e com consentimento adequado.</p>
                    </div>
                </div>
            </footer>
        `;
    }
    
    // Renderizar a aplicação
    root.innerHTML = App();
    
    // Adicionar funcionalidades interativas
    addInteractivity();
});

// Funcionalidades interativas
function addInteractivity() {
    // Smooth scroll para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animação de entrada para elementos visíveis
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.card-hover, .animate-float').forEach(el => {
        observer.observe(el);
    });
    
    // Efeito de hover nos botões
    document.querySelectorAll('.btn-hero, .btn-secondary-hero').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}
