// LinkedIn CV Auto-Application System
// Automation script for applying to IT Manager/Cloud/Azure positions

class LinkedInAutoApplicator {
    constructor(config = {}) {
        this.config = {
            dailyLimit: config.dailyLimit || 10,
            keywords: config.keywords || ['Manager IT', 'Cloud Manager', 'Azure Manager', 'Azure Architect', 'DevOps Manager'],
            location: config.location || 'Madrid, España',
            delay: config.delay || 3000, // 3 seconds between actions
            ...config
        };
        
        this.applicationsToday = 0;
        this.totalApplications = 0;
        this.jobQueue = [];
        this.isRunning = false;
    }

    // Initialize the application
    async init() {
        console.log('🚀 LinkedIn CV Auto-Aplicador iniciado');
        this.loadStoredData();
        this.setupUI();
        await this.checkLinkedInSession();
    }

    // Load stored application data
    loadStoredData() {
        const today = new Date().toDateString();
        const lastDate = localStorage.getItem('lastApplicationDate');
        
        if (lastDate !== today) {
            this.applicationsToday = 0;
            localStorage.setItem('lastApplicationDate', today);
        } else {
            this.applicationsToday = parseInt(localStorage.getItem('dailyApplications') || '0');
        }
        
        this.totalApplications = parseInt(localStorage.getItem('totalApplications') || '0');
    }

    // Setup user interface
    setupUI() {
        // This would integrate with the HTML interface
        console.log(`📊 Aplicaciones hoy: ${this.applicationsToday}/${this.config.dailyLimit}`);
        console.log(`📈 Total aplicaciones: ${this.totalApplications}`);
    }

    // Check if user is logged into LinkedIn
    async checkLinkedInSession() {
        if (!window.location.hostname.includes('linkedin.com')) {
            console.warn('⚠️ No estás en LinkedIn. Ve a linkedin.com/jobs para usar esta herramienta.');
            return false;
        }
        
        // Check if user is logged in
        const profileButton = document.querySelector('[data-control-name="identity_welcome_message"]');
        if (!profileButton) {
            console.error('❌ No has iniciado sesión en LinkedIn');
            return false;
        }
        
        console.log('✅ Sesión de LinkedIn activa');
        return true;
    }

    // Search for relevant jobs
    async searchJobs() {
        console.log('🔍 Buscando vacantes relevantes...');
        
        const searchUrl = this.buildSearchUrl();
        console.log(`🌐 URL de búsqueda: ${searchUrl}`);
        
        // Navigate to search results
        if (window.location.href !== searchUrl) {
            window.location.href = searchUrl;
            return;
        }
        
        await this.waitForPageLoad();
        const jobs = await this.extractJobListings();
        
        console.log(`📋 Encontradas ${jobs.length} vacantes`);
        return jobs;
    }

    // Build LinkedIn search URL
    buildSearchUrl() {
        const baseUrl = 'https://www.linkedin.com/jobs/search/';
        const params = new URLSearchParams({
            keywords: this.config.keywords.join(' OR '),
            location: this.config.location,
            distance: '25',
            f_TPR: 'r86400', // Posted in last 24 hours
            f_JT: 'F', // Full-time
            f_E: '3,4,5,6', // Mid-Senior level and above
            sortBy: 'DD' // Sort by date
        });
        
        return `${baseUrl}?${params.toString()}`;
    }

    // Wait for page to load
    async waitForPageLoad(selector = '.jobs-search-results-list', timeout = 10000) {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();
            
            const checkElement = () => {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                } else if (Date.now() - startTime > timeout) {
                    reject(new Error('Timeout waiting for page load'));
                } else {
                    setTimeout(checkElement, 500);
                }
            };
            
            checkElement();
        });
    }

    // Extract job listings from current page
    async extractJobListings() {
        const jobElements = document.querySelectorAll('.job-card-container');
        const jobs = [];
        
        for (let i = 0; i < jobElements.length; i++) {
            const jobElement = jobElements[i];
            const job = await this.extractJobDetails(jobElement);
            
            if (job && this.isRelevantJob(job)) {
                jobs.push(job);
            }
            
            // Respect rate limits
            await this.delay(500);
        }
        
        return jobs;
    }

    // Extract details from a single job listing
    async extractJobDetails(jobElement) {
        try {
            const titleElement = jobElement.querySelector('.job-card-list__title');
            const companyElement = jobElement.querySelector('.job-card-container__company-name');
            const locationElement = jobElement.querySelector('.job-card-container__metadata-item');
            const linkElement = jobElement.querySelector('a[data-control-name="job_card_list_title"]');
            
            if (!titleElement || !companyElement || !linkElement) {
                return null;
            }
            
            const job = {
                id: linkElement.href.match(/jobs\/view\/(\d+)/)?.[1],
                title: titleElement.textContent.trim(),
                company: companyElement.textContent.trim(),
                location: locationElement?.textContent.trim() || '',
                url: linkElement.href,
                posted: this.extractPostedTime(jobElement),
                applied: false
            };
            
            // Get additional details by clicking the job
            await this.getJobDescription(job);
            
            return job;
        } catch (error) {
            console.error('Error extracting job details:', error);
            return null;
        }
    }

    // Get detailed job description
    async getJobDescription(job) {
        try {
            // Click on the job to see details
            const jobLink = document.querySelector(`a[href*="${job.id}"]`);
            if (jobLink) {
                jobLink.click();
                await this.delay(2000);
                
                const descriptionElement = await this.waitForPageLoad('.jobs-description-content__text', 5000);
                if (descriptionElement) {
                    job.description = descriptionElement.textContent.trim();
                }
            }
        } catch (error) {
            console.log('Could not get job description:', error.message);
        }
    }

    // Check if job is relevant based on keywords
    isRelevantJob(job) {
        const relevantKeywords = [
            'manager', 'architecture', 'architect', 'azure', 'cloud', 
            'devops', 'lead', 'senior', 'principal', 'director'
        ];
        
        const jobText = (job.title + ' ' + job.description || '').toLowerCase();
        
        return relevantKeywords.some(keyword => 
            jobText.includes(keyword.toLowerCase())
        );
    }

    // Extract posted time from job element
    extractPostedTime(jobElement) {
        const timeElement = jobElement.querySelector('time');
        if (timeElement) {
            return timeElement.textContent.trim();
        }
        
        const postedElement = jobElement.querySelector('.job-card-container__listed-time');
        return postedElement?.textContent.trim() || 'Unknown';
    }

    // Apply to a specific job
    async applyToJob(job) {
        if (this.applicationsToday >= this.config.dailyLimit) {
            console.log('🛑 Límite diario alcanzado');
            return false;
        }
        
        console.log(`📨 Aplicando a: ${job.title} en ${job.company}`);
        
        try {
            // Navigate to job page
            window.location.href = job.url;
            await this.waitForPageLoad('.jobs-apply-button', 5000);
            
            // Check if already applied
            const alreadyApplied = document.querySelector('.jobs-s-applied');
            if (alreadyApplied) {
                console.log('⚠️ Ya aplicaste a esta vacante');
                return false;
            }
            
            // Check if Easy Apply is available
            const easyApplyButton = document.querySelector('.jobs-apply-button--top-card [aria-label*="Easy Apply"]');
            if (!easyApplyButton) {
                console.log('⚠️ Easy Apply no disponible para esta vacante');
                return false;
            }
            
            // Click Easy Apply
            easyApplyButton.click();
            await this.delay(2000);
            
            // Handle application form
            const success = await this.handleApplicationForm();
            
            if (success) {
                this.applicationsToday++;
                this.totalApplications++;
                this.saveApplicationData();
                
                console.log(`✅ Aplicación exitosa! Total hoy: ${this.applicationsToday}`);
                return true;
            }
            
            return false;
            
        } catch (error) {
            console.error('Error applying to job:', error);
            return false;
        }
    }

    // Handle the Easy Apply application form
    async handleApplicationForm() {
        try {
            let currentStep = 0;
            const maxSteps = 5; // Prevent infinite loops
            
            while (currentStep < maxSteps) {
                await this.delay(1500);
                
                // Check if application is complete
                const successMessage = document.querySelector('.jobs-easy-apply-modal h2');
                if (successMessage && successMessage.textContent.includes('Application sent')) {
                    return true;
                }
                
                // Fill out current form step
                await this.fillFormStep();
                
                // Click Next or Submit button
                const nextButton = document.querySelector('.jobs-easy-apply-footer__right-actions button[aria-label*="Next"]') ||
                                 document.querySelector('.jobs-easy-apply-footer__right-actions button[aria-label*="Submit"]') ||
                                 document.querySelector('.jobs-easy-apply-footer__right-actions button[type="submit"]');
                
                if (!nextButton || nextButton.disabled) {
                    console.log('❌ No se puede continuar con la aplicación');
                    return false;
                }
                
                nextButton.click();
                currentStep++;
            }
            
            return false;
        } catch (error) {
            console.error('Error in application form:', error);
            return false;
        }
    }

    // Fill out current form step
    async fillFormStep() {
        // Fill text inputs
        const textInputs = document.querySelectorAll('.jobs-easy-apply-modal input[type="text"]:not([disabled])');
        for (const input of textInputs) {
            if (!input.value) {
                const placeholder = input.placeholder.toLowerCase();
                if (placeholder.includes('phone') || placeholder.includes('teléfono')) {
                    input.value = '+34 600 000 000'; // Default phone
                } else if (placeholder.includes('website') || placeholder.includes('portfolio')) {
                    input.value = 'https://linkedin.com/in/yourprofile';
                }
                input.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }
        
        // Handle dropdown selections
        const dropdowns = document.querySelectorAll('.jobs-easy-apply-modal select:not([disabled])');
        for (const dropdown of dropdowns) {
            if (dropdown.value === '' && dropdown.options.length > 1) {
                // Select first non-empty option
                for (let i = 1; i < dropdown.options.length; i++) {
                    if (dropdown.options[i].value) {
                        dropdown.value = dropdown.options[i].value;
                        dropdown.dispatchEvent(new Event('change', { bubbles: true }));
                        break;
                    }
                }
            }
        }
        
        // Handle radio buttons and checkboxes for required fields
        const requiredRadios = document.querySelectorAll('.jobs-easy-apply-modal input[type="radio"][required]:not(:checked)');
        for (const radio of requiredRadios) {
            if (radio.name && !document.querySelector(`input[name="${radio.name}"]:checked`)) {
                radio.checked = true;
                radio.dispatchEvent(new Event('change', { bubbles: true }));
                break;
            }
        }
    }

    // Start automated application process
    async startAutomation() {
        if (this.isRunning) {
            console.log('⚠️ Automatización ya está en ejecución');
            return;
        }
        
        this.isRunning = true;
        console.log('🤖 Iniciando automatización...');
        
        try {
            const jobs = await this.searchJobs();
            let applied = 0;
            
            for (const job of jobs) {
                if (this.applicationsToday >= this.config.dailyLimit) {
                    console.log('🏁 Límite diario alcanzado');
                    break;
                }
                
                const success = await this.applyToJob(job);
                if (success) {
                    applied++;
                }
                
                // Delay between applications
                await this.delay(this.config.delay);
            }
            
            console.log(`🎉 Automatización completada. Aplicaciones enviadas: ${applied}`);
            
        } catch (error) {
            console.error('Error en automatización:', error);
        } finally {
            this.isRunning = false;
        }
    }

    // Save application data to localStorage
    saveApplicationData() {
        localStorage.setItem('dailyApplications', this.applicationsToday.toString());
        localStorage.setItem('totalApplications', this.totalApplications.toString());
        localStorage.setItem('lastApplicationDate', new Date().toDateString());
    }

    // Utility function for delays
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Stop automation
    stop() {
        this.isRunning = false;
        console.log('⏹️ Automatización detenida');
    }
}

// Usage example and initialization
const autoApplicator = new LinkedInAutoApplicator({
    dailyLimit: 10,
    keywords: ['Manager IT', 'Cloud Manager', 'Azure Manager', 'Azure Architect', 'DevOps Manager'],
    location: 'Madrid, España',
    delay: 5000 // 5 seconds between applications
});

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => autoApplicator.init());
} else {
    autoApplicator.init();
}

// Make it available globally
window.linkedinAutoApplicator = autoApplicator;

// Console commands for manual control
console.log(`
🚀 LinkedIn CV Auto-Aplicador cargado!

Comandos disponibles:
- linkedinAutoApplicator.startAutomation() - Iniciar automatización
- linkedinAutoApplicator.searchJobs() - Buscar trabajos
- linkedinAutoApplicator.stop() - Detener automatización

Configuración actual:
- Límite diario: ${autoApplicator.config.dailyLimit}
- Palabras clave: ${autoApplicator.config.keywords.join(', ')}
- Ubicación: ${autoApplicator.config.location}
`);
