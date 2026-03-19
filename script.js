// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Fuzzy Logic System
//         this.fuzzySystem = {
//             linguisticVariables: {
//                 poor: { min: 0, max: 40 },
//                 fair: { min: 30, max: 60 },
//                 good: { min: 50, max: 80 },
//                 excellent: { min: 70, max: 100 }
//             },
//             fuzzyRules: [
//                 { if: { speech: 'excellent', content: 'excellent', confidence: 'excellent' }, then: 'outstanding' },
//                 { if: { speech: 'good', content: 'good', confidence: 'good' }, then: 'very_good' },
//                 { if: { speech: 'fair', content: 'fair', confidence: 'fair' }, then: 'good_enough' },
//                 { if: { speech: 'poor', content: 'poor', confidence: 'poor' }, then: 'needs_improvement' }
//             ]
//         };

//         // 4. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 5. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: ["Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects.", "Explain a time you had to learn a new technology quickly."],
//                 hard: ["Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection."]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: ["How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?"],
//                 hard: ["Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?"]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: ["How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?"],
//                 hard: ["Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?"]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: ["How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?"],
//                 hard: ["Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?"]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: ["How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?"],
//                 hard: ["Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?"]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: ["Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales."],
//                 hard: ["Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?"]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: ["How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?"],
//                 hard: ["Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?"]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: ["How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?"],
//                 hard: ["Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?"]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');
//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', () => {
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked')) this.startInterview(level);
//             });
//         });
//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('nextLevel').addEventListener('click', () => this.goToNextLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.currentUser.totalScore;
//         this.showInstructions();
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');
//         if (this.scores.easy >= 80) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.bg-yellow-400').innerHTML = 'Available';
//         }
//         if (this.scores.medium >= 80) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.bg-red-400').innerHTML = 'Available';
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
//         this.startTime = Date.now();
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
//         this.startTimer();
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
//     }

//     startTimer() {
//         const durations = { easy: 300, medium: 600, hard: 900 };
//         let timeRemaining = durations[this.currentLevel];
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             document.getElementById('timeRemaining').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         avatar.className = 'ai-avatar mx-auto mb-4';
//         if (state === 'speaking') avatar.classList.add('speaking');
//         else if (state === 'thinking') avatar.classList.add('thinking');
//     }

//     speakCurrentQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { if (this.recognition) { this.recognition.start(); this.isRecording = true; document.getElementById('startRecording').classList.add('hidden'); document.getElementById('stopRecording').classList.remove('hidden'); } }
//     stopRecording() { if (this.recognition && this.isRecording) { this.recognition.stop(); this.isRecording = false; document.getElementById('startRecording').classList.remove('hidden'); document.getElementById('stopRecording').classList.add('hidden'); } }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.updateAllProgressBars(score);
//         this.generateFuzzyFeedback(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     updateAllProgressBars() { /* Implementation for updating UI bars */ }
//     generateFuzzyFeedback() { /* Implementation for text feedback */ }
//     stopCamera() { if (this.videoStream) this.videoStream.getTracks().forEach(t => t.stop()); }
//     retryLevel() { this.startInterview(this.currentLevel); }
//     goToNextLevel() { /* Logic to advance */ }
//     backToHome() { this.showInstructions(); }
//     saveUserData() { localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); }
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data) { this.currentUser = data.user; this.scores = data.scores; this.showMainApp(); }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });
//-------------------------------------------------------------------------------------------

//-------------------------------------------------------------------------------------------

// first update 



// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Fuzzy Logic System
//         this.fuzzySystem = {
//             linguisticVariables: {
//                 poor: { min: 0, max: 40 },
//                 fair: { min: 30, max: 60 },
//                 good: { min: 50, max: 80 },
//                 excellent: { min: 70, max: 100 }
//             },
//             fuzzyRules: [
//                 { if: { speech: 'excellent', content: 'excellent', confidence: 'excellent' }, then: 'outstanding' },
//                 { if: { speech: 'good', content: 'good', confidence: 'good' }, then: 'very_good' },
//                 { if: { speech: 'fair', content: 'fair', confidence: 'fair' }, then: 'good_enough' },
//                 { if: { speech: 'poor', content: 'poor', confidence: 'poor' }, then: 'needs_improvement' }
//             ]
//         };

//         // 4. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 5. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: ["Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects.", "Explain a time you had to learn a new technology quickly."],
//                 hard: ["Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection."]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: ["How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?"],
//                 hard: ["Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?"]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: ["How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?"],
//                 hard: ["Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?"]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: ["How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?"],
//                 hard: ["Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?"]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: ["How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?"],
//                 hard: ["Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?"]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: ["Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales."],
//                 hard: ["Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?"]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: ["How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?"],
//                 hard: ["Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?"]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: ["How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?"],
//                 hard: ["Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?"]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             // NEW CHANGE: If an interview is active, speak the question now that the camera is on
//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', () => {
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked')) this.startInterview(level);
//             });
//         });
//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('nextLevel').addEventListener('click', () => this.goToNextLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.currentUser.totalScore;
//         this.showInstructions();
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');
//         if (this.scores.easy >= 80) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.bg-yellow-400').innerHTML = 'Available';
//         }
//         if (this.scores.medium >= 80) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.bg-red-400').innerHTML = 'Available';
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
//         this.startTime = Date.now();
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
//         this.startTimer();
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
//     }

//     startTimer() {
//         const durations = { easy: 300, medium: 600, hard: 900 };
//         let timeRemaining = durations[this.currentLevel];
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             document.getElementById('timeRemaining').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         // Initial call will check camera status before speaking
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         avatar.className = 'ai-avatar mx-auto mb-4';
//         if (state === 'speaking') avatar.classList.add('speaking');
//         else if (state === 'thinking') avatar.classList.add('thinking');
//     }

//     speakCurrentQuestion() {
//         // NEW CHANGE: System remains silent if camera is not active
//         if (!this.isVideoActive) {
//             console.log("Speech blocked: Camera must be active to speak.");
//             return; 
//         }

//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;

//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { if (this.recognition) { this.recognition.start(); this.isRecording = true; document.getElementById('startRecording').classList.add('hidden'); document.getElementById('stopRecording').classList.remove('hidden'); } }
//     stopRecording() { if (this.recognition && this.isRecording) { this.recognition.stop(); this.isRecording = false; document.getElementById('startRecording').classList.remove('hidden'); document.getElementById('stopRecording').classList.add('hidden'); } }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.updateAllProgressBars(score);
//         this.generateFuzzyFeedback(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     updateAllProgressBars() { /* Implementation for updating UI bars */ }
//     generateFuzzyFeedback() { /* Implementation for text feedback */ }
//     stopCamera() { if (this.videoStream) this.videoStream.getTracks().forEach(t => t.stop()); this.isVideoActive = false; }
//     retryLevel() { this.startInterview(this.currentLevel); }
//     goToNextLevel() { /* Logic to advance */ }
//     backToHome() { this.showInstructions(); }
//     saveUserData() { localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); }
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data) { this.currentUser = data.user; this.scores = data.scores; this.showMainApp(); }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });

// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: ["Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects.", "Explain a time you had to learn a new technology quickly."],
//                 hard: ["Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection."]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: ["How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?"],
//                 hard: ["Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?"]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: ["How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?"],
//                 hard: ["Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?"]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: ["How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?"],
//                 hard: ["Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?"]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: ["How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?"],
//                 hard: ["Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?"]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: ["Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales."],
//                 hard: ["Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?"]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: ["How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?"],
//                 hard: ["Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?"]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: ["How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?"],
//                 hard: ["Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?"]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             // NEW CHANGE: Start the timer and enable buttons ONLY after camera is active
//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     // Helper to enable/disable Submit and Skip buttons
//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         submitBtn.disabled = !isEnabled;
//         skipBtn.disabled = !isEnabled;

//         if (isEnabled) {
//             submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//         } else {
//             submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', () => {
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked')) this.startInterview(level);
//             });
//         });
//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('nextLevel').addEventListener('click', () => this.goToNextLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.currentUser.totalScore;
//         this.showInstructions();
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');
//         if (this.scores.easy >= 80) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.bg-yellow-400').innerHTML = 'Available';
//         }
//         if (this.scores.medium >= 80) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.bg-red-400').innerHTML = 'Available';
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         // NEW CHANGE: Disable interaction buttons initially
//         this.toggleInterviewControls(false);

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         // Timer will start in startCamera() instead of here
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer); // Clear any existing timer
        
//         const durations = { easy: 300, medium: 600, hard: 900 };
//         let timeRemaining = durations[this.currentLevel];
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             document.getElementById('timeRemaining').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         avatar.className = 'ai-avatar mx-auto mb-4';
//         if (state === 'speaking') avatar.classList.add('speaking');
//         else if (state === 'thinking') avatar.classList.add('thinking');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) {
//             console.log("Speech blocked: Camera must be active to speak.");
//             return; 
//         }

//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;

//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { if (this.recognition) { this.recognition.start(); this.isRecording = true; document.getElementById('startRecording').classList.add('hidden'); document.getElementById('stopRecording').classList.remove('hidden'); } }
//     stopRecording() { if (this.recognition && this.isRecording) { this.recognition.stop(); this.isRecording = false; document.getElementById('startRecording').classList.remove('hidden'); document.getElementById('stopRecording').classList.add('hidden'); } }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { if (this.videoStream) this.videoStream.getTracks().forEach(t => t.stop()); this.isVideoActive = false; }
//     retryLevel() { this.startInterview(this.currentLevel); }
//     goToNextLevel() { /* Logic to advance */ }
//     backToHome() { this.showInstructions(); }
//     saveUserData() { localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); }
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data) { this.currentUser = data.user; this.scores = data.scores; this.showMainApp(); }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });



//******************** the user button works ********************************************


// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: ["Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects.", "Explain a time you had to learn a new technology quickly."],
//                 hard: ["Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection."]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: ["How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?"],
//                 hard: ["Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?"]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: ["How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?"],
//                 hard: ["Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?"]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: ["How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?"],
//                 hard: ["Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?"]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: ["How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?"],
//                 hard: ["Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?"]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: ["Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales."],
//                 hard: ["Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?"]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: ["How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?"],
//                 hard: ["Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?"]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: ["How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?"],
//                 hard: ["Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?"]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (!indicator) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (warning && this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         // Registration
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
        
//         // Navigation
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         // New User / Logout Button logic
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) {
//             newUserBtn.addEventListener('click', () => this.logout());
//         }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', () => {
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked')) this.startInterview(level);
//             });
//         });

//         // Interview Controls
//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
        
//         // Results
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     // UPDATED: Logic to clear user and show registration
//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             // Simple approach: reload the page to reset all states
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');
//         if (this.scores.easy >= 80) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.bg-yellow-400').innerHTML = 'Available';
//         }
//         if (this.scores.medium >= 80) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.bg-red-400').innerHTML = 'Available';
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
        
//         const durations = { easy: 300, medium: 600, hard: 900 };
//         let timeRemaining = durations[this.currentLevel];
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4';
//         if (state === 'speaking') avatar.classList.add('speaking');
//         else if (state === 'thinking') avatar.classList.add('thinking');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) {
//             console.log("Speech blocked: Camera must be active.");
//             return; 
//         }

//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;

//         window.speechSynthesis.cancel(); // Stop any current speech
//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) this.videoStream.getTracks().forEach(t => t.stop()); 
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             // Ensure registration modal is visible if no data
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });


// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: ["Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects.", "Explain a time you had to learn a new technology quickly."],
//                 hard: ["Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection."]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: ["How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?"],
//                 hard: ["Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?"]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: ["How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?"],
//                 hard: ["Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?"]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: ["How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?"],
//                 hard: ["Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?"]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: ["How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?"],
//                 hard: ["Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?"]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: ["Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales."],
//                 hard: ["Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?"]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: ["How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?"],
//                 hard: ["Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?"]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: ["How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?"],
//                 hard: ["Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?"]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (!indicator) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (warning && this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', (e) => {
//                 // If the user clicked the force-unlock button specifically, handle that
//                 if (e.target.classList.contains('force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level);
//                     return;
//                 }
                
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     // NEW FEATURE: Presentation Mode Unlock
//     handleForceUnlock(level) {
//         const prevLevel = level === 'medium' ? 'Easy' : 'Medium';
//         alert(`Note: You haven't passed the ${prevLevel} level with 80+ score yet, but unlocking this level for demonstration purposes.`);
        
//         if (level === 'medium') this.unlockedLevels.medium = true;
//         if (level === 'hard') this.unlockedLevels.hard = true;
        
//         this.updateLevelCards();
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         // Logic for Medium Level
//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
//         } else {
//             mediumCard.classList.add('locked');
//             // Ensure the card has a force unlock button if it doesn't exist
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn mt-2 bg-blue-600 text-white text-xs px-2 py-1 rounded hover:bg-blue-700 transition';
//                 btn.textContent = 'Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         // Logic for Hard Level
//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn mt-2 bg-blue-600 text-white text-xs px-2 py-1 rounded hover:bg-blue-700 transition';
//                 btn.textContent = 'Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, 5);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         const durations = { easy: 300, medium: 600, hard: 900 };
//         let timeRemaining = durations[this.currentLevel];
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4';
//         if (state === 'speaking') avatar.classList.add('speaking');
//         else if (state === 'thinking') avatar.classList.add('thinking');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) this.videoStream.getTracks().forEach(t => t.stop()); 
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });

//************************************************************************************** */

// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: [
//                     "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
//                     "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "What is the difference between synchronous and asynchronous programming?", "Describe how you would test a complex piece of business logic."
//                 ],
//                 hard: [
//                     "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
//                     "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "How do you handle database migrations with zero downtime?", "Describe your strategy for identifying and fixing a memory leak in a production environment."
//                 ]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: [
//                     "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
//                     "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
//                 ],
//                 hard: [
//                     "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
//                     "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
//                 ]
//             },
//             finance: {
//                 easy: ["Why are you interested in finance?", "What do you know about financial statements?", "How do you stay updated with financial news?", "Describe your experience with budgeting.", "What does financial planning mean to you?"],
//                 medium: [
//                     "How would you analyze a company's financial health?", "Explain the concept of risk management in finance.", "Describe your experience with financial modeling.", "How do you evaluate investment opportunities?", "What strategies would you use for portfolio diversification?", "Explain the difference between cash basis and accrual accounting.", "How do you forecast cash flow?", "Describe a time you found a discrepancy in a financial report.",
//                     "Explain the Time Value of Money principle in your own words.", "How do you holistically assess the creditworthiness of a small business?", "What is your approach to executing a thorough cost-benefit analysis?", "Describe the step-by-step process of a reliable month-end close."
//                 ],
//                 hard: [
//                     "Design a financial strategy for a company going through merger and acquisition.", "How would you handle a major market downturn?", "Explain complex financial derivatives and their applications.", "Describe your approach to international finance and currency risk.", "How would you implement ESG criteria in investment decisions?", "How would you value a tech startup that is currently pre-revenue?", "Design a dynamic hedging strategy for a multinational corporation.", "Explain the impact of sudden macroeconomic policy changes on your investment thesis.",
//                     "Build a DCF (Discounted Cash Flow) model from the ground up.", "How would you structure a comprehensive leveraged buyout (LBO)?", "Explain the long-term implications of an inverted yield curve.", "Design a quantitative trading algorithm based on momentum indicators."
//                 ]
//             },
//             healthcare: {
//                 easy: ["What motivates you to work in healthcare?", "How do you ensure patient confidentiality?", "Describe your experience with healthcare technology.", "How do you handle stressful situations?", "What does quality patient care mean to you?"],
//                 medium: [
//                     "How would you improve patient experience in a healthcare facility?", "Describe your approach to healthcare data management.", "How do you stay updated with medical advancements?", "Explain the importance of interdisciplinary collaboration in healthcare.", "How would you handle a conflict with a colleague?", "How do you prioritize patients in a fast-paced environment?", "Describe your experience with Electronic Health Records (EHR).", "How do you handle delivering difficult news to patients or families?",
//                     "How do you handle recurring issues of patient non-compliance?", "Explain HIPAA compliance clearly in technical implementation terms.", "Describe your past experience with complex clinical trial management.", "How do you tactfully address health literacy issues with diverse patients?"
//                 ],
//                 hard: [
//                     "Design a strategy to implement telemedicine across a hospital network.", "How would you handle a major healthcare crisis or pandemic?", "Explain the challenges and opportunities of AI in healthcare.", "Describe your approach to healthcare policy and regulation compliance.", "How would you improve healthcare accessibility in underserved communities?", "Design a protocol for reducing hospital-acquired infections.", "How would you navigate ethical dilemmas involving end-of-life care?", "Formulate a strategy for optimizing hospital resource allocation during peak flu season.",
//                     "Design a highly accurate predictive model for hospital patient readmission rates.", "How would you optimize supply chain logistics holistically in a sprawling hospital network?", "Develop an actionable strategy for transitioning a legacy hospital to value-based care.", "Explain the multifaceted operational approach you would take to handle a novel infectious disease outbreak."
//                 ]
//             },
//             education: {
//                 easy: ["Why do you want to work in education?", "Describe your teaching philosophy.", "How do you engage students who are struggling?", "What role does technology play in education?", "How do you assess student learning?"],
//                 medium: [
//                     "How would you differentiate instruction for diverse learners?", "Describe your experience with curriculum development.", "How do you incorporate technology in the classroom effectively?", "What strategies do you use for classroom management?", "How do you collaborate with parents and colleagues?", "How do you handle behavioral issues in the classroom?", "Describe your process for creating inclusive lesson plans.", "How do you measure long-term student growth beyond standard tests?",
//                     "How do you create fair, standardized rubrics for highly subjective assignments?", "Describe your practical approach to flipped classroom methodologies.", "How do you manage emotionally charged parent-teacher communications effectively?", "Explain the operational differences between formative and summative assessments."
//                 ],
//                 hard: [
//                     "Design an educational program for students with special needs.", "How would you address educational inequality in your district?", "Explain your approach to assessment and data-driven instruction.", "Describe your strategy for implementing project-based learning.", "How would you handle a major educational policy change?", "How would you restructure an underperforming school?", "Design a modern curriculum that prepares students for jobs that don't exist yet.", "Explain your strategy for securing and allocating school funding effectively.",
//                     "Design an empathetic and effective district-wide mental health support framework.", "How would you go about implementing competency-based education at scale across a large district?", "Develop a comprehensive, scalable teacher evaluation and retention program.", "Propose a robust administrative strategy to drastically reduce student dropout rates."
//                 ]
//             },
//             sales: {
//                 easy: ["What interests you about sales?", "How do you build rapport with customers?", "Describe your experience with customer service.", "How do you handle rejection?", "What makes a good salesperson?"],
//                 medium: [
//                     "Describe your sales process from lead generation to closing.", "How do you use CRM systems effectively?", "What strategies do you use for negotiation?", "How do you identify and qualify potential customers?", "Describe your experience with B2B or B2C sales.", "How do you prioritize your time when you have multiple leads?", "Explain a time you successfully upsold a client.", "How do you handle objections about price?",
//                     "How do you professionally handle a prospect who continuously ghosts you?", "Explain the MEDDIC or BANT sales methodology and how you apply it.", "How do you structure a highly effective cold email?", "Describe your systematic process for conducting a thorough discovery call."
//                 ],
//                 hard: [
//                     "Design a sales strategy for entering a new international market.", "How would you turn around an underperforming sales team?", "Explain your approach to complex, high-value sales cycles.", "Describe your strategy for managing key accounts.", "How would you use data analytics to optimize sales performance?", "Plan a go-to-market strategy for an enterprise SaaS product.", "How do you forecast revenue accurately in a highly volatile market?", "Negotiate a hypothetical multi-year, multi-million dollar contract.",
//                     "Design a compensation plan that naturally aligns with aggressive year-over-year growth goals.", "How would you strategically resurrect a completely dead pipeline of enterprise leads?", "Develop a new partner and channel sales program from scratch.", "Explain how you would handle an acquisition scenario where multiple sales territories severely overlap."
//                 ]
//             },
//             hr: {
//                 easy: ["Why are you interested in human resources?", "How do you ensure employee confidentiality?", "Describe your experience with recruitment.", "How do you handle employee conflicts?", "What does employee engagement mean to you?"],
//                 medium: [
//                     "How would you improve company culture?", "Describe your experience with performance management systems.", "How do you develop and implement HR policies?", "What strategies do you use for talent retention?", "How do you handle difficult employee relations issues?", "Describe your process for onboarding a new employee.", "How do you approach offboarding an employee?", "Explain your experience with employment law compliance.",
//                     "How do you conduct an insightful and actionable exit interview?", "Explain the concept of employer branding and why it matters.", "How do you manage remote team engagement and prevent burnout?", "Describe your structured approach to resolving pay equity issues."
//                 ],
//                 hard: [
//                     "Design a comprehensive diversity and inclusion program.", "How would you handle a major organizational restructuring?", "Explain your approach to compensation and benefits strategy.", "Describe your strategy for leadership development and succession planning.", "How would you implement change management across a large organization?", "How would you negotiate and manage a difficult union dispute?", "Design a scalable hiring process for a hyper-growth company.", "Develop an action plan responding to a severe harassment allegation involving leadership.",
//                     "Design a smooth, organization-wide change management plan for hybrid work transitions.", "How would you professionally handle a sudden, widespread unionization effort?", "Develop a tax-compliant, attractive global mobility program for international assignments.", "Propose a robust strategy for managing an aging workforce while ensuring continuous knowledge transfer."
//                 ]
//             },
//             design: {
//                 easy: ["What inspires your design work?", "Describe your design process.", "How do you handle creative blocks?", "What design tools are you most comfortable with?", "How do you incorporate user feedback in your designs?"],
//                 medium: [
//                     "How do you balance aesthetics with functionality?", "Describe your experience with responsive design.", "How do you approach user research and testing?", "What's your experience with design systems?", "How do you collaborate with developers and product managers?", "How do you ensure your designs meet accessibility standards?", "Describe your approach to mobile-first design.", "Explain a time you had to compromise on a design purely for technical constraints.",
//                     "How do you effectively present complex design concepts to non-designers?", "Explain how the principles of Gestalt psychology influence your everyday design workflow.", "How do you effectively create, maintain, and utilize a user persona?", "Describe your end-to-end process for preparing and conducting an ethnographic user study."
//                 ],
//                 hard: [
//                     "Design a complete user experience for a mobile banking application.", "How would you redesign a major e-commerce platform for better conversion?", "Explain your approach to accessibility and inclusive design.", "Describe your strategy for design leadership and team management.", "How would you implement design thinking across an entire organization?", "Design the overarching architecture for an enterprise-level content management system.", "How would you create and enforce a unified design system across a portfolio of 15 different apps?", "Propose a paradigm shift for navigating immersive spatial computing interfaces.",
//                     "Design a robust UI/UX framework to handle highly secure, ethical AI interactions.", "How would you methodically overhaul a massive, legacy enterprise software interface without alienating current users?", "Develop a credible strategy and metrics framework for measuring the direct ROI of your design unit.", "Propose a fully accessible virtual reality interface paradigm that scales to neurodivergent users."
//                 ]
//             }
//         };

//         this.init();
//     }

//     init() {
//         this.injectAnimationStyles();
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }
    
//     injectAnimationStyles() {
//         if (!document.getElementById('interview-prep-styles')) {
//             const style = document.createElement('style');
//             style.id = 'interview-prep-styles';
//             style.textContent = `
//                 @keyframes unlockShake {
//                     0% { transform: translateX(0); }
//                     25% { transform: translateX(-4px) rotate(-3deg); }
//                     50% { transform: translateX(4px) rotate(3deg); }
//                     75% { transform: translateX(-4px) rotate(-3deg); }
//                     100% { transform: translateX(0) rotate(0); }
//                 }
//                 @keyframes unlockOpen {
//                     0% { transform: scale(1); opacity: 1; }
//                     50% { transform: scale(1.3); color: #22c55e; }
//                     100% { transform: scale(1); opacity: 0; }
//                 }
//                 @keyframes unlockGlow {
//                     0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
//                     50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
//                     100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
//                 }
//                 .unlocking-card {
//                     animation: unlockGlow 1.5s ease-out forwards;
//                 }
//                 .unlocking-card .force-unlock-btn {
//                     animation: unlockShake 0.4s ease-in-out;
//                     pointer-events: none;
//                 }
//                 .lock-icon-animate {
//                     animation: unlockOpen 1s ease-in-out forwards !important;
//                 }
//             `;
//             document.head.appendChild(style);
//         }
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (!indicator) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (warning && this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             // Need to remove old listeners properly, but practically standard delegation usually fixes this 
//             // Better to attach one listener to levelSelection parent or handle deeply
//             card.addEventListener('click', (e) => {
//                 // If the user clicked the force-unlock button specifically
//                 if (e.target.closest('.force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level, card);
//                     return; // Prevent triggering the card click logic immediately
//                 }
                
//                 const level = card.dataset.level;
//                 // Only start the interview if it's NOT locked and NOT currently animating an unlock
//                 if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
//     }

//     handleForceUnlock(level, cardElement) {
//         // Prevent multiple clicks
//         if (cardElement.classList.contains('unlocking-card')) return;
        
//         cardElement.classList.add('unlocking-card');

//         // Play visual unlock animation on the icon
//         const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
//         if (icon) {
//             icon.classList.remove('fa-lock', 'text-gray-400');
//             icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
//         }

//         const btn = cardElement.querySelector('.force-unlock-btn');
//         if (btn) {
//             btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
//             btn.classList.replace('bg-blue-600', 'bg-green-500');
//             btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
//         }

//         // Wait for 1.5s for the animation to finish before proceeding
//         setTimeout(() => {
//             // Update button text to Unlocked and remove spinner
//             if (btn) {
//                 btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
//             }
            
//             // Unlock logical flag internally
//             if (level === 'medium') this.unlockedLevels.medium = true;
//             if (level === 'hard') this.unlockedLevels.hard = true;
            
//             // Wait slightly longer to display the "Unlocked" briefly
//             setTimeout(() => {
//                 // Remove the unlocking animation class
//                 cardElement.classList.remove('unlocking-card');
                
//                 // Update the UI immediately to remove lock classes and recreate UI
//                 this.updateLevelCards();
//             }, 500);
//         }, 1500);
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 document.getElementById('userResponse').value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         // Logic for Medium Level
//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             // Adjust icon
//             const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             mediumCard.classList.add('locked');
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         // Logic for Hard Level
//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             // Adjust icon
//             const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         // Dynamic question counts based on level
//         const counts = { easy: 5, medium: 8, hard: 10 };
//         const numQuestions = counts[level] || 5;
//         // Shuffle and truncate questions array
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         // Durations: easy 5 mins (300s), medium 15 mins (900s), hard 20 mins (1200s)
//         const durations = { easy: 300, medium: 900, hard: 1200 };
//         let timeRemaining = durations[this.currentLevel];
        
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) {
//                 timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//                 // Add urgent color if less than 60 seconds
//                 if (timeRemaining <= 60) {
//                     timerEl.classList.add('text-red-500', 'font-bold');
//                 } else {
//                     timerEl.classList.remove('text-red-500', 'font-bold');
//                 }
//             }
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
//         document.getElementById('userResponse').value = '';
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
//         if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
//         else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
//         const utterance = new SpeechSynthesisUtterance(question);
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         const response = document.getElementById('userResponse').value;
//         if (response.trim()) {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//             else this.endInterview();
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2;
//         return Math.round(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) {
//             this.videoStream.getTracks().forEach(t => t.stop()); 
//         }
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });

// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: [
//                     "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
//                     "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "[CODING CHALLENGE] Write a function that returns the nth number in the Fibonacci sequence.", "[CODING CHALLENGE] In your preferred language, write a function that takes an array of integers and returns the two numbers that sum up to a specific target."
//                 ],
//                 hard: [
//                     "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
//                     "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "[CODING CHALLENGE] Write a complete class to implement an LRU (Least Recently Used) Cache from scratch.", "[CODING CHALLENGE] Create a recursive function that flattens a deeply nested JSON object structure into a single-level dictionary of dot-notated key-value pairs."
//                 ]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: [
//                     "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
//                     "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
//                 ],
//                 hard: [
//                     "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
//                     "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
//                 ]
//             },
//             finance: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             healthcare: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             education: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             sales: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             hr: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             design: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] }
//         };

//         this.init();
//     }

//     init() {
//         this.injectAnimationStyles();
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }
    
//     injectAnimationStyles() {
//         if (!document.getElementById('interview-prep-styles')) {
//             const style = document.createElement('style');
//             style.id = 'interview-prep-styles';
//             style.textContent = `
//                 @keyframes unlockShake {
//                     0% { transform: translateX(0); }
//                     25% { transform: translateX(-4px) rotate(-3deg); }
//                     50% { transform: translateX(4px) rotate(3deg); }
//                     75% { transform: translateX(-4px) rotate(-3deg); }
//                     100% { transform: translateX(0) rotate(0); }
//                 }
//                 @keyframes unlockOpen {
//                     0% { transform: scale(1); opacity: 1; }
//                     50% { transform: scale(1.3); color: #22c55e; }
//                     100% { transform: scale(1); opacity: 0; }
//                 }
//                 @keyframes unlockGlow {
//                     0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
//                     50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
//                     100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
//                 }
//                 .unlocking-card {
//                     animation: unlockGlow 1.5s ease-out forwards;
//                 }
//                 .unlocking-card .force-unlock-btn {
//                     animation: unlockShake 0.4s ease-in-out;
//                     pointer-events: none;
//                 }
//                 .lock-icon-animate {
//                     animation: unlockOpen 1s ease-in-out forwards !important;
//                 }
//             `;
//             document.head.appendChild(style);
//         }
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         if (!indicator) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
//             if (warning && this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', (e) => {
//                 if (e.target.closest('.force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level, card);
//                     return; 
//                 }
                
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
        
//         // Setup Editor toggles
//         document.getElementById('openEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(true));
//         document.getElementById('closeEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(false));
//     }

//     handleForceUnlock(level, cardElement) {
//         if (cardElement.classList.contains('unlocking-card')) return;
        
//         cardElement.classList.add('unlocking-card');

//         // Play visual unlock animation on the icon
//         const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
//         if (icon) {
//             icon.classList.remove('fa-lock', 'text-gray-400');
//             icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
//         }

//         const btn = cardElement.querySelector('.force-unlock-btn');
//         if (btn) {
//             btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
//             btn.classList.replace('bg-blue-600', 'bg-green-500');
//             btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
//         }

//         setTimeout(() => {
//             if (btn) {
//                 btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
//             }
            
//             if (level === 'medium') this.unlockedLevels.medium = true;
//             if (level === 'hard') this.unlockedLevels.hard = true;
            
//             setTimeout(() => {
//                 cardElement.classList.remove('unlocking-card');
//                 this.updateLevelCards();
//             }, 500);
//         }, 1500);
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 const textArea = document.getElementById('userResponse');
//                 if (textArea) textArea.value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             mediumCard.classList.add('locked');
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);
//         this.prepareInputEnvironment();

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }
    
//     prepareInputEnvironment() {
//         const isSoftwareDev = this.currentUser.domain === 'software';
//         const isHigherLevel = this.currentLevel === 'medium' || this.currentLevel === 'hard';
//         const openEditorBtn = document.getElementById('openEditorBtn');
        
//         // Reset everything initially
//         this.toggleEditorVisibility(false);
        
//         if (isSoftwareDev && isHigherLevel) {
//             // Show the "Open Code Editor" blue button underneath the interviewer
//             openEditorBtn.classList.remove('hidden');
//         } else {
//             // Hide the button entirely
//             openEditorBtn.classList.add('hidden');
//         }
//     }
    
//     toggleEditorVisibility(showEditor) {
//         const codingEnv = document.getElementById('codingEnvironment');
//         const textEnv = document.getElementById('textEnvironment');
        
//         if (showEditor) {
//             codingEnv.classList.remove('hidden');
//             codingEnv.classList.add('flex');
            
//             textEnv.classList.add('hidden');
//             textEnv.classList.remove('flex');
            
//             document.getElementById('userCodeResponse').focus();
//         } else {
//             codingEnv.classList.add('hidden');
//             codingEnv.classList.remove('flex');
            
//             textEnv.classList.remove('hidden');
//             textEnv.classList.add('flex');
            
//             document.getElementById('userResponse').focus();
//         }
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         const counts = { easy: 5, medium: 8, hard: 10 };
//         const numQuestions = counts[level] || 5;
//         if (!domainQuestions || domainQuestions.length === 0) return ["Placeholder Question"];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         const durations = { easy: 300, medium: 900, hard: 1200 };
//         let timeRemaining = durations[this.currentLevel];
        
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) {
//                 timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//                 if (timeRemaining <= 60) {
//                     timerEl.classList.add('text-red-500');
//                 } else {
//                     timerEl.classList.remove('text-red-500');
//                 }
//             }
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
        
//         // Always reset inputs and close the code editor for the new question
//         const textResponse = document.getElementById('userResponse');
//         const codeResponse = document.getElementById('userCodeResponse');
//         if (textResponse) textResponse.value = '';
//         if (codeResponse) codeResponse.value = '';
//         this.toggleEditorVisibility(false);
        
//         // Fun tweak: If question has "[CODING CHALLENGE]" string in it, auto-open the code editor if they are IT student!
//         if (question.includes('[CODING CHALLENGE]')) {
//              this.toggleEditorVisibility(true);
//         }
        
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
//         if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
//         else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
        
//         // Strip the [CODING CHALLENGE] prefix when speaking so it sounds natural
//         let speakableText = question.replace('[CODING CHALLENGE]', '').trim();
//         const utterance = new SpeechSynthesisUtterance(speakableText);
        
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         // Collect from whichever box is currently active/visible
//         let response = '';
//         const codingEnv = document.getElementById('codingEnvironment');
        
//         // If the coding environment is currently showing, capture from it
//         if (!codingEnv.classList.contains('hidden')) {
//             response = document.getElementById('userCodeResponse') ? document.getElementById('userCodeResponse').value : '';
//             // Once grabbed, we optionally can force it closed (the displayQuestion() function will handle resetting it anyway)
//         } else {
//             response = document.getElementById('userResponse') ? document.getElementById('userResponse').value : '';
//         }

//         if (response.trim() || response === '') {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) {
//                 this.displayQuestion();
//             } else {
//                 this.endInterview();
//             }
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         const score = this.calculateFinalScore();
//         this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], score);
//         this.showResults(score);
//         this.saveUserData();
//     }

//     calculateFinalScore() {
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2 || 70;
//         return Math.floor(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score) {
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').className = `fuzzy-indicator fuzzy-${term} ml-2`;
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
//         this.stopCamera();
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) {
//             this.videoStream.getTracks().forEach(t => t.stop()); 
//         }
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });

// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: [
//                     "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
//                     "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "[CODING CHALLENGE] Write a function that returns the nth number in the Fibonacci sequence.", "[CODING CHALLENGE] In your preferred language, write a function that takes an array of integers and returns the two numbers that sum up to a specific target."
//                 ],
//                 hard: [
//                     "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
//                     "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "[CODING CHALLENGE] Write a complete class to implement an LRU (Least Recently Used) Cache from scratch.", "[CODING CHALLENGE] Create a recursive function that flattens a deeply nested JSON object structure into a single-level dictionary of dot-notated key-value pairs."
//                 ]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: [
//                     "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
//                     "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
//                 ],
//                 hard: [
//                     "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
//                     "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
//                 ]
//             },
//             finance: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             healthcare: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             education: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             sales: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             hr: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             design: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] }
//         };

//         this.init();
//     }

//     init() {
//         this.injectAnimationStyles();
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }
    
//     injectAnimationStyles() {
//         if (!document.getElementById('interview-prep-styles')) {
//             const style = document.createElement('style');
//             style.id = 'interview-prep-styles';
//             style.textContent = `
//                 @keyframes unlockShake {
//                     0% { transform: translateX(0); }
//                     25% { transform: translateX(-4px) rotate(-3deg); }
//                     50% { transform: translateX(4px) rotate(3deg); }
//                     75% { transform: translateX(-4px) rotate(-3deg); }
//                     100% { transform: translateX(0) rotate(0); }
//                 }
//                 @keyframes unlockOpen {
//                     0% { transform: scale(1); opacity: 1; }
//                     50% { transform: scale(1.3); color: #22c55e; }
//                     100% { transform: scale(1); opacity: 0; }
//                 }
//                 @keyframes unlockGlow {
//                     0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
//                     50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
//                     100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
//                 }
//                 .unlocking-card {
//                     animation: unlockGlow 1.5s ease-out forwards;
//                 }
//                 .unlocking-card .force-unlock-btn {
//                     animation: unlockShake 0.4s ease-in-out;
//                     pointer-events: none;
//                 }
//                 .lock-icon-animate {
//                     animation: unlockOpen 1s ease-in-out forwards !important;
//                 }
//             `;
//             document.head.appendChild(style);
//         }
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         const videoContainer = document.querySelector('.video-container');
        
//         if (!indicator || !videoContainer) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
            
//             // Add visual green border class 
//             videoContainer.classList.add('video-status-good');
//             videoContainer.classList.remove('video-status-bad');
            
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
            
//             // Add visual red border class
//             videoContainer.classList.add('video-status-bad');
//             videoContainer.classList.remove('video-status-good');
            
//             if (warning && this.cheatingDetection.lookingAwayDuration > 3000) warning.style.display = 'block';
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 5000) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', (e) => {
//                 if (e.target.closest('.force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level, card);
//                     return; 
//                 }
                
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
        
//         // Setup Editor toggles
//         document.getElementById('openEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(true));
//         document.getElementById('closeEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(false));
//     }

//     handleForceUnlock(level, cardElement) {
//         if (cardElement.classList.contains('unlocking-card')) return;
        
//         cardElement.classList.add('unlocking-card');

//         // Play visual unlock animation on the icon
//         const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
//         if (icon) {
//             icon.classList.remove('fa-lock', 'text-gray-400');
//             icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
//         }

//         const btn = cardElement.querySelector('.force-unlock-btn');
//         if (btn) {
//             btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
//             btn.classList.replace('bg-blue-600', 'bg-green-500');
//             btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
//         }

//         setTimeout(() => {
//             if (btn) {
//                 btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
//             }
            
//             if (level === 'medium') this.unlockedLevels.medium = true;
//             if (level === 'hard') this.unlockedLevels.hard = true;
            
//             setTimeout(() => {
//                 cardElement.classList.remove('unlocking-card');
//                 this.updateLevelCards();
//             }, 500);
//         }, 1500);
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 const textArea = document.getElementById('userResponse');
//                 if (textArea) textArea.value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             mediumCard.classList.add('locked');
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);
//         this.prepareInputEnvironment();

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }
    
//     prepareInputEnvironment() {
//         const isSoftwareDev = this.currentUser.domain === 'software';
//         const isHigherLevel = this.currentLevel === 'medium' || this.currentLevel === 'hard';
//         const openEditorBtn = document.getElementById('openEditorBtn');
        
//         // Reset everything initially
//         this.toggleEditorVisibility(false);
        
//         if (isSoftwareDev && isHigherLevel) {
//             // Show the "Open Code Editor" blue button underneath the interviewer
//             openEditorBtn.classList.remove('hidden');
//         } else {
//             // Hide the button entirely
//             openEditorBtn.classList.add('hidden');
//         }
//     }
    
//     toggleEditorVisibility(showEditor) {
//         const codingEnv = document.getElementById('codingEnvironment');
//         const textEnv = document.getElementById('textEnvironment');
        
//         if (showEditor) {
//             codingEnv.classList.remove('hidden');
//             codingEnv.classList.add('flex');
            
//             textEnv.classList.add('hidden');
//             textEnv.classList.remove('flex');
            
//             document.getElementById('userCodeResponse').focus();
//         } else {
//             codingEnv.classList.add('hidden');
//             codingEnv.classList.remove('flex');
            
//             textEnv.classList.remove('hidden');
//             textEnv.classList.add('flex');
            
//             document.getElementById('userResponse').focus();
//         }
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         const counts = { easy: 5, medium: 8, hard: 10 };
//         const numQuestions = counts[level] || 5;
//         if (!domainQuestions || domainQuestions.length === 0) return ["Placeholder Question"];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         const durations = { easy: 300, medium: 900, hard: 1200 };
//         let timeRemaining = durations[this.currentLevel];
        
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) {
//                 timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//                 if (timeRemaining <= 60) {
//                     timerEl.classList.add('text-red-500');
//                 } else {
//                     timerEl.classList.remove('text-red-500');
//                 }
//             }
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
        
//         // Always reset inputs and close the code editor for the new question
//         const textResponse = document.getElementById('userResponse');
//         const codeResponse = document.getElementById('userCodeResponse');
//         if (textResponse) textResponse.value = '';
//         if (codeResponse) codeResponse.value = '';
//         this.toggleEditorVisibility(false);
        
//         // Fun tweak: If question has "[CODING CHALLENGE]" string in it, auto-open the code editor if they are IT student!
//         if (question.includes('[CODING CHALLENGE]')) {
//              this.toggleEditorVisibility(true);
//         }
        
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
//         if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
//         else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
        
//         // Strip the [CODING CHALLENGE] prefix when speaking so it sounds natural
//         let speakableText = question.replace('[CODING CHALLENGE]', '').trim();
//         const utterance = new SpeechSynthesisUtterance(speakableText);
        
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         // Collect from whichever box is currently active/visible
//         let response = '';
//         const codingEnv = document.getElementById('codingEnvironment');
        
//         // If the coding environment is currently showing, capture from it
//         if (!codingEnv.classList.contains('hidden')) {
//             response = document.getElementById('userCodeResponse') ? document.getElementById('userCodeResponse').value : '';
//             // Once grabbed, we optionally can force it closed (the displayQuestion() function will handle resetting it anyway)
//         } else {
//             response = document.getElementById('userResponse') ? document.getElementById('userResponse').value : '';
//         }

//         if (response.trim() || response === '') {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) {
//                 this.displayQuestion();
//             } else {
//                 this.endInterview();
//             }
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     async endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
        
//         // Show loading spinner while we wait for Python backend
//         const spinner = document.getElementById('backendLoadingSpinner');
//         const finalScoreDisplay = document.getElementById('finalScore');
//         const fuzzyDisplay = document.getElementById('scoreFuzzy');
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
        
//         if(spinner) spinner.classList.remove('hidden');
//         if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.add('opacity-50');
//         if(panel) panel.classList.add('hidden');

//         // Prepare data for the backend Python soft-computing engine
//         const combinedTranscripts = this.responses.map(r => r.answer).join(" ");
//         const interviewDurationSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        
//         // The visual score calculated from the JS face landmarks (Real-time data)
//         const visualScore = this.calculateVisualScore(); 

//         const payload = {
//             transcript: combinedTranscripts,
//             duration_seconds: interviewDurationSeconds,
//             visual_score: visualScore
//         };

//         try {
//             const response = await fetch('http://127.0.0.1:5000/api/analyze', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(payload)
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
            
//             if (data.status === 'success') {
//                 this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], data.scores.final_score);
//                 this.showResults(data.scores.final_score, data.scores.breakdown, data.insights);
//             } else {
//                throw new Error(data.error || 'Backend failed to process');
//             }

//         } catch (error) {
//             console.error("Error communicating with Python backend:", error);
//             // Fallback to JS-only score if backend is down
//             const fallbackScore = this.calculateFallbackScore();
//             this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], fallbackScore);
//             this.showResults(fallbackScore, { "Visual Score (Fallback)": fallbackScore, "Audio Score": "N/A" }, ["Backend connection failed. Showing partial results."]);
//         } finally {
//             if(spinner) spinner.classList.add('hidden');
//             if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.remove('opacity-50');
//             this.saveUserData();
//             this.stopCamera();
//         }
//     }

//     calculateVisualScore() {
//         const eyeContactScore = this.performanceMetrics.eyeContact || 0;
//         const postureScore = this.performanceMetrics.bodyPosture || 0;
//         return Math.floor((eyeContactScore * 0.6) + (postureScore * 0.4));
//     }

//     calculateFallbackScore() {
//         const answeredQuestions = this.responses.filter(r => r.answer.trim() !== 'Skipped' && r.answer.trim() !== '').length;
//         if (answeredQuestions === 0) return 0;
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2 || 0;
//         return Math.floor(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score, breakdown = {}, insights = []) {
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').className = `fuzzy-indicator fuzzy-${term} ml-2`;
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
        
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
//         const grid = document.getElementById('breakdownGrid');
//         const insightsList = document.getElementById('insightsList');
        
//         if (panel && grid && insightsList) {
//             panel.classList.remove('hidden');
            
//             // Populate breakdown grid
//             grid.innerHTML = '';
//             for (const [key, value] of Object.entries(breakdown)) {
//                 let colorClass = 'text-green-400';
//                 if (typeof value === 'number') {
//                      if (value < 60) colorClass = 'text-red-400';
//                      else if (value < 80) colorClass = 'text-yellow-400';
//                 }
                
//                 grid.innerHTML += `
//                     <div class="bg-black bg-opacity-20 p-4 rounded-lg flex justify-between items-center border border-white border-opacity-10">
//                         <span class="text-white text-sm font-medium">${key}</span>
//                         <span class="${colorClass} font-bold text-xl">${value}${typeof value === 'number' ? '%' : ''}</span>
//                     </div>
//                 `;
//             }
            
//             // Populate insights
//             insightsList.innerHTML = '';
//             if (insights.length > 0) {
//                  insights.forEach(insight => {
//                       insightsList.innerHTML += `<li class="mb-1">${insight}</li>`;
//                  });
//             } else {
//                  insightsList.innerHTML = `<li class="text-green-300">Great job! No major critical insights detected.</li>`;
//             }
//         }
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) {
//             this.videoStream.getTracks().forEach(t => t.stop()); 
//         }
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });


// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             hasFlaggedCurrentBreak: false,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: [
//                     "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
//                     "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "[CODING CHALLENGE] Write a function that returns the nth number in the Fibonacci sequence.", "[CODING CHALLENGE] In your preferred language, write a function that takes an array of integers and returns the two numbers that sum up to a specific target."
//                 ],
//                 hard: [
//                     "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
//                     "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "[CODING CHALLENGE] Write a complete class to implement an LRU (Least Recently Used) Cache from scratch.", "[CODING CHALLENGE] Create a recursive function that flattens a deeply nested JSON object structure into a single-level dictionary of dot-notated key-value pairs."
//                 ]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: [
//                     "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
//                     "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
//                 ],
//                 hard: [
//                     "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
//                     "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
//                 ]
//             },
//             finance: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             healthcare: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             education: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             sales: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             hr: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             design: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] }
//         };

//         this.init();
//     }

//     init() {
//         this.injectAnimationStyles();
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }
    
//     injectAnimationStyles() {
//         if (!document.getElementById('interview-prep-styles')) {
//             const style = document.createElement('style');
//             style.id = 'interview-prep-styles';
//             style.textContent = `
//                 @keyframes unlockShake {
//                     0% { transform: translateX(0); }
//                     25% { transform: translateX(-4px) rotate(-3deg); }
//                     50% { transform: translateX(4px) rotate(3deg); }
//                     75% { transform: translateX(-4px) rotate(-3deg); }
//                     100% { transform: translateX(0) rotate(0); }
//                 }
//                 @keyframes unlockOpen {
//                     0% { transform: scale(1); opacity: 1; }
//                     50% { transform: scale(1.3); color: #22c55e; }
//                     100% { transform: scale(1); opacity: 0; }
//                 }
//                 @keyframes unlockGlow {
//                     0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
//                     50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
//                     100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
//                 }
//                 .unlocking-card {
//                     animation: unlockGlow 1.5s ease-out forwards;
//                 }
//                 .unlocking-card .force-unlock-btn {
//                     animation: unlockShake 0.4s ease-in-out;
//                     pointer-events: none;
//                 }
//                 .lock-icon-animate {
//                     animation: unlockOpen 1s ease-in-out forwards !important;
//                 }
//             `;
//             document.head.appendChild(style);
//         }
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         return Math.abs(eyeCenter.x - 320) < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         const videoContainer = document.querySelector('.video-container');
        
//         if (!indicator || !videoContainer) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
            
//             // Add visual green border class 
//             videoContainer.classList.add('video-status-good');
//             videoContainer.classList.remove('video-status-bad');
            
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
            
//             if (this.cheatingDetection.lookingAwayDuration > 3000) {
//                 // Add visual red border class only after 3 seconds
//                 videoContainer.classList.add('video-status-bad');
//                 videoContainer.classList.remove('video-status-good');
//                 if (warning) warning.style.display = 'block';
//             } else {
//                 // Neutral state during grace period
//                 videoContainer.classList.remove('video-status-good');
//                 videoContainer.classList.remove('video-status-bad');
//                 if (warning) warning.style.display = 'none';
//             }
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 3000 && !this.cheatingDetection.hasFlaggedCurrentBreak) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//                 this.cheatingDetection.hasFlaggedCurrentBreak = true;
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//             this.cheatingDetection.hasFlaggedCurrentBreak = false;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', (e) => {
//                 if (e.target.closest('.force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level, card);
//                     return; 
//                 }
                
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
        
//         // Setup Editor toggles
//         document.getElementById('openEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(true));
//         document.getElementById('closeEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(false));
//     }

//     handleForceUnlock(level, cardElement) {
//         if (cardElement.classList.contains('unlocking-card')) return;
        
//         cardElement.classList.add('unlocking-card');

//         // Play visual unlock animation on the icon
//         const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
//         if (icon) {
//             icon.classList.remove('fa-lock', 'text-gray-400');
//             icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
//         }

//         const btn = cardElement.querySelector('.force-unlock-btn');
//         if (btn) {
//             btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
//             btn.classList.replace('bg-blue-600', 'bg-green-500');
//             btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
//         }

//         setTimeout(() => {
//             if (btn) {
//                 btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
//             }
            
//             if (level === 'medium') this.unlockedLevels.medium = true;
//             if (level === 'hard') this.unlockedLevels.hard = true;
            
//             setTimeout(() => {
//                 cardElement.classList.remove('unlocking-card');
//                 this.updateLevelCards();
//             }, 500);
//         }, 1500);
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 const textArea = document.getElementById('userResponse');
//                 if (textArea) textArea.value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             mediumCard.classList.add('locked');
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);
//         this.prepareInputEnvironment();

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }
    
//     prepareInputEnvironment() {
//         const isSoftwareDev = this.currentUser.domain === 'software';
//         const isHigherLevel = this.currentLevel === 'medium' || this.currentLevel === 'hard';
//         const openEditorBtn = document.getElementById('openEditorBtn');
        
//         // Reset everything initially
//         this.toggleEditorVisibility(false);
        
//         if (isSoftwareDev && isHigherLevel) {
//             // Show the "Open Code Editor" blue button underneath the interviewer
//             openEditorBtn.classList.remove('hidden');
//         } else {
//             // Hide the button entirely
//             openEditorBtn.classList.add('hidden');
//         }
//     }
    
//     toggleEditorVisibility(showEditor) {
//         const codingEnv = document.getElementById('codingEnvironment');
//         const textEnv = document.getElementById('textEnvironment');
        
//         if (showEditor) {
//             codingEnv.classList.remove('hidden');
//             codingEnv.classList.add('flex');
            
//             textEnv.classList.add('hidden');
//             textEnv.classList.remove('flex');
            
//             document.getElementById('userCodeResponse').focus();
//         } else {
//             codingEnv.classList.add('hidden');
//             codingEnv.classList.remove('flex');
            
//             textEnv.classList.remove('hidden');
//             textEnv.classList.add('flex');
            
//             document.getElementById('userResponse').focus();
//         }
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         const counts = { easy: 5, medium: 8, hard: 10 };
//         const numQuestions = counts[level] || 5;
//         if (!domainQuestions || domainQuestions.length === 0) return ["Placeholder Question"];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         const durations = { easy: 300, medium: 900, hard: 1200 };
//         let timeRemaining = durations[this.currentLevel];
        
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) {
//                 timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//                 if (timeRemaining <= 60) {
//                     timerEl.classList.add('text-red-500');
//                 } else {
//                     timerEl.classList.remove('text-red-500');
//                 }
//             }
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
        
//         // Always reset inputs and close the code editor for the new question
//         const textResponse = document.getElementById('userResponse');
//         const codeResponse = document.getElementById('userCodeResponse');
//         if (textResponse) textResponse.value = '';
//         if (codeResponse) codeResponse.value = '';
//         this.toggleEditorVisibility(false);
        
//         // Fun tweak: If question has "[CODING CHALLENGE]" string in it, auto-open the code editor if they are IT student!
//         if (question.includes('[CODING CHALLENGE]')) {
//              this.toggleEditorVisibility(true);
//         }
        
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
//         if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
//         else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
        
//         // Strip the [CODING CHALLENGE] prefix when speaking so it sounds natural
//         let speakableText = question.replace('[CODING CHALLENGE]', '').trim();
//         const utterance = new SpeechSynthesisUtterance(speakableText);
        
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         // Collect from whichever box is currently active/visible
//         let response = '';
//         const codingEnv = document.getElementById('codingEnvironment');
        
//         // If the coding environment is currently showing, capture from it
//         if (!codingEnv.classList.contains('hidden')) {
//             response = document.getElementById('userCodeResponse') ? document.getElementById('userCodeResponse').value : '';
//             // Once grabbed, we optionally can force it closed (the displayQuestion() function will handle resetting it anyway)
//         } else {
//             response = document.getElementById('userResponse') ? document.getElementById('userResponse').value : '';
//         }

//         if (response.trim() || response === '') {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) {
//                 this.displayQuestion();
//             } else {
//                 this.endInterview();
//             }
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     async endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
        
//         // Show loading spinner while we wait for Python backend
//         const spinner = document.getElementById('backendLoadingSpinner');
//         const finalScoreDisplay = document.getElementById('finalScore');
//         const fuzzyDisplay = document.getElementById('scoreFuzzy');
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
        
//         if(spinner) spinner.classList.remove('hidden');
//         if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.add('opacity-50');
//         if(panel) panel.classList.add('hidden');

//         // Prepare data for the backend Python soft-computing engine
//         const combinedTranscripts = this.responses.map(r => r.answer).join(" ");
//         const interviewDurationSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        
//         // The visual score calculated from the JS face landmarks (Real-time data)
//         const visualScore = this.calculateVisualScore(); 

//         const payload = {
//             transcript: combinedTranscripts,
//             duration_seconds: interviewDurationSeconds,
//             visual_score: visualScore,
//             eye_contact_breaks: this.cheatingDetection.eyeContactBreaks
//         };

//         try {
//             const response = await fetch('http://127.0.0.1:5000/api/analyze', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(payload)
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
            
//             if (data.status === 'success') {
//                 this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], data.scores.final_score);
//                 this.showResults(data.scores.final_score, data.scores.breakdown, data.insights);
//             } else {
//                throw new Error(data.error || 'Backend failed to process');
//             }

//         } catch (error) {
//             console.error("Error communicating with Python backend:", error);
//             // Fallback to JS-only score if backend is down
//             const fallbackScore = this.calculateFallbackScore();
//             this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], fallbackScore);
//             this.showResults(fallbackScore, { "Visual Score (Fallback)": fallbackScore, "Audio Score": "N/A" }, ["Backend connection failed. Showing partial results."]);
//         } finally {
//             if(spinner) spinner.classList.add('hidden');
//             if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.remove('opacity-50');
//             this.saveUserData();
//             this.stopCamera();
//         }
//     }

//     calculateVisualScore() {
//         const eyeContactScore = this.performanceMetrics.eyeContact || 0;
//         const postureScore = this.performanceMetrics.bodyPosture || 0;
//         return Math.floor((eyeContactScore * 0.6) + (postureScore * 0.4));
//     }

//     calculateFallbackScore() {
//         const answeredQuestions = this.responses.filter(r => r.answer.trim() !== 'Skipped' && r.answer.trim() !== '').length;
//         if (answeredQuestions === 0) return 0;
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2 || 0;
//         return Math.floor(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score, breakdown = {}, insights = []) {
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').className = `fuzzy-indicator fuzzy-${term} ml-2`;
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
        
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
//         const grid = document.getElementById('breakdownGrid');
//         const insightsList = document.getElementById('insightsList');
        
//         if (panel && grid && insightsList) {
//             panel.classList.remove('hidden');
            
//             // Populate breakdown grid
//             grid.innerHTML = '';
//             for (const [key, value] of Object.entries(breakdown)) {
//                 let colorClass = 'text-green-400';
//                 if (typeof value === 'number') {
//                      if (value < 60) colorClass = 'text-red-400';
//                      else if (value < 80) colorClass = 'text-yellow-400';
//                 }
                
//                 grid.innerHTML += `
//                     <div class="bg-black bg-opacity-20 p-4 rounded-lg flex justify-between items-center border border-white border-opacity-10">
//                         <span class="text-white text-sm font-medium">${key}</span>
//                         <span class="${colorClass} font-bold text-xl">${value}${typeof value === 'number' ? '%' : ''}</span>
//                     </div>
//                 `;
//             }
            
//             // Populate insights
//             insightsList.innerHTML = '';
//             if (insights.length > 0) {
//                  insights.forEach(insight => {
//                       insightsList.innerHTML += `<li class="mb-1">${insight}</li>`;
//                  });
//             } else {
//                  insightsList.innerHTML = `<li class="text-green-300">Great job! No major critical insights detected.</li>`;
//             }
//         }
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) {
//             this.videoStream.getTracks().forEach(t => t.stop()); 
//         }
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });

// class InterviewPrepApp {
//     constructor() {
//         // 1. Initial State
//         this.currentUser = null;
//         this.currentLevel = null;
//         this.currentQuestionIndex = 0;
//         this.questions = [];
//         this.responses = [];
//         this.startTime = null;
//         this.timer = null;
//         this.recognition = null;
//         this.isRecording = false;
        
//         this.scores = {
//             easy: 0,
//             medium: 0,
//             hard: 0
//         };
        
//         this.unlockedLevels = {
//             easy: true,
//             medium: false,
//             hard: false
//         };

//         // 2. Video & Tracking State
//         this.videoStream = null;
//         this.faceDetector = null;
//         this.isVideoActive = false;
//         this.eyeContactData = [];
//         this.bodyLanguageData = [];
//         this.cheatingDetection = {
//             eyeContactBreaks: 0,
//             lookingAwayDuration: 0,
//             hasFlaggedCurrentBreak: false,
//             suspiciousPatterns: []
//         };

//         // 3. Performance Metrics
//         this.performanceMetrics = {
//             speechQuality: 0,
//             contentRelevance: 0,
//             confidenceLevel: 0,
//             eyeContact: 0,
//             bodyPosture: 0,
//             gestures: 0,
//             timeManagement: 0,
//             honestyScore: 0,
//             engagement: 0
//         };

//         // 4. Unified Questions Database
//         this.questionsDatabase = {
//             software: {
//                 easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
//                 medium: [
//                     "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
//                     "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "[CODING CHALLENGE] Write a function that returns the nth number in the Fibonacci sequence.", "[CODING CHALLENGE] In your preferred language, write a function that takes an array of integers and returns the two numbers that sum up to a specific target."
//                 ],
//                 hard: [
//                     "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
//                     "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "[CODING CHALLENGE] Write a complete class to implement an LRU (Least Recently Used) Cache from scratch.", "[CODING CHALLENGE] Create a recursive function that flattens a deeply nested JSON object structure into a single-level dictionary of dot-notated key-value pairs."
//                 ]
//             },
//             marketing: {
//                 easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
//                 medium: [
//                     "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
//                     "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
//                 ],
//                 hard: [
//                     "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
//                     "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
//                 ]
//             },
//             finance: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             healthcare: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             education: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             sales: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             hr: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
//             design: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] }
//         };

//         this.init();
//     }

//     init() {
//         this.injectAnimationStyles();
//         this.setupEventListeners();
//         this.setupSpeechRecognition();
//         this.loadUserData();
//         this.initializeFaceDetection();
//     }
    
//     injectAnimationStyles() {
//         if (!document.getElementById('interview-prep-styles')) {
//             const style = document.createElement('style');
//             style.id = 'interview-prep-styles';
//             style.textContent = `
//                 @keyframes unlockShake {
//                     0% { transform: translateX(0); }
//                     25% { transform: translateX(-4px) rotate(-3deg); }
//                     50% { transform: translateX(4px) rotate(3deg); }
//                     75% { transform: translateX(-4px) rotate(-3deg); }
//                     100% { transform: translateX(0) rotate(0); }
//                 }
//                 @keyframes unlockOpen {
//                     0% { transform: scale(1); opacity: 1; }
//                     50% { transform: scale(1.3); color: #22c55e; }
//                     100% { transform: scale(1); opacity: 0; }
//                 }
//                 @keyframes unlockGlow {
//                     0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
//                     50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
//                     100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
//                 }
//                 .unlocking-card {
//                     animation: unlockGlow 1.5s ease-out forwards;
//                 }
//                 .unlocking-card .force-unlock-btn {
//                     animation: unlockShake 0.4s ease-in-out;
//                     pointer-events: none;
//                 }
//                 .lock-icon-animate {
//                     animation: unlockOpen 1s ease-in-out forwards !important;
//                 }
//                 /* Soft Computing visual box styles */
//                 .video-container {
//                     border: 4px solid transparent;
//                     transition: all 0.5s ease-in-out;
//                 }
//                 .video-status-good {
//                     border-color: #10b981 !important;
//                     box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
//                 }
//                 .video-status-warning {
//                     border-color: #f59e0b !important;
//                     box-shadow: 0 0 15px rgba(245, 158, 11, 0.5);
//                 }
//                 .video-status-bad {
//                     border-color: #ef4444 !important;
//                     box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
//                 }
//             `;
//             document.head.appendChild(style);
//         }
//     }

//     async initializeFaceDetection() {
//         try {
//             if (typeof tf !== 'undefined' && typeof faceLandmarksDetection !== 'undefined') {
//                 await tf.ready();
//                 const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
//                 this.faceDetector = await faceLandmarksDetection.createDetector(model, {
//                     runtime: 'tfjs',
//                     refineLandmarks: true,
//                     maxFaces: 1
//                 });
//                 console.log('Face detection initialized successfully');
//             }
//         } catch (error) {
//             console.log('Face detection not available:', error);
//         }
//     }

//     async startCamera() {
//         try {
//             const video = document.getElementById('userVideo');
//             this.videoStream = await navigator.mediaDevices.getUserMedia({
//                 video: { width: 640, height: 480, facingMode: 'user' }
//             });
//             video.srcObject = this.videoStream;
//             this.isVideoActive = true;
//             this.startFaceDetection();
            
//             const btn = document.getElementById('startCamera');
//             btn.textContent = 'Camera Active';
//             btn.disabled = true;
//             btn.classList.add('bg-gray-500');

//             this.startTime = Date.now();
//             this.startTimer();
//             this.toggleInterviewControls(true);

//             if (this.questions.length > 0) {
//                 this.speakCurrentQuestion();
//             }

//         } catch (error) {
//             console.error('Camera access denied:', error);
//             alert('Camera access is required. Please allow access.');
//         }
//     }

//     toggleInterviewControls(isEnabled) {
//         const submitBtn = document.getElementById('submitResponse');
//         const skipBtn = document.getElementById('skipQuestion');
        
//         if (submitBtn && skipBtn) {
//             submitBtn.disabled = !isEnabled;
//             skipBtn.disabled = !isEnabled;

//             if (isEnabled) {
//                 submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
//             } else {
//                 submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
//                 skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
//             }
//         }
//     }

//     async startFaceDetection() {
//         if (!this.faceDetector || !this.isVideoActive) return;
//         const video = document.getElementById('userVideo');
//         const detectFace = async () => {
//             if (video.readyState === 4 && this.isVideoActive) {
//                 try {
//                     const faces = await this.faceDetector.estimateFaces(video);
//                     if (faces.length > 0) this.analyzeFaceData(faces[0]);
//                     else this.updateEyeContactIndicator(false);
//                 } catch (error) {
//                     console.log('Face detection error:', error);
//                 }
//             }
//             if (this.isVideoActive) requestAnimationFrame(detectFace);
//         };
//         detectFace();
//     }

//     analyzeFaceData(face) {
//         const eyeLandmarks = this.getEyeLandmarks(face);
//         const isLookingAtCamera = this.detectEyeContact(eyeLandmarks);
//         this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
//         this.detectCheatingPatterns(isLookingAtCamera);
//         this.updateEyeContactIndicator(isLookingAtCamera);
//         this.analyzeBodyLanguage(face);
//     }

//     getEyeLandmarks(face) {
//         const keypoints = face.keypoints;
//         const leftEye = keypoints.filter(p => (p.name && p.name.includes('leftEye')) || (p.x >= 150 && p.x <= 220 && p.y >= 180 && p.y <= 220));
//         const rightEye = keypoints.filter(p => (p.name && p.name.includes('rightEye')) || (p.x >= 420 && p.x <= 490 && p.y >= 180 && p.y <= 220));
//         return { leftEye, rightEye };
//     }

//     // Soft computing approach to evaluate focus ratio
//     detectEyeContact(eyeLandmarks) {
//         const leftEyeCenter = this.calculateCenter(eyeLandmarks.leftEye);
//         const rightEyeCenter = this.calculateCenter(eyeLandmarks.rightEye);
//         const eyeCenter = { x: (leftEyeCenter.x + rightEyeCenter.x) / 2, y: (leftEyeCenter.y + rightEyeCenter.y) / 2 };
//         const deviation = Math.abs(eyeCenter.x - 320);
//         return deviation < 100;
//     }

//     calculateCenter(points) {
//         if (points.length === 0) return { x: 0, y: 0 };
//         const sum = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }), { x: 0, y: 0 });
//         return { x: sum.x / points.length, y: sum.y / points.length };
//     }

//     // Bounding Box Logic applying soft thresholds (green / yellow / red bounds)
//     updateEyeContactIndicator(isLookingAtCamera) {
//         const indicator = document.getElementById('eyeContactIndicator');
//         const warning = document.getElementById('cheatingWarning');
//         const videoContainer = document.querySelector('.video-container');
        
//         if (!indicator || !videoContainer) return;

//         if (isLookingAtCamera) {
//             indicator.className = 'eye-contact-indicator eye-contact-good';
//             indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
//             if (warning) warning.style.display = 'none';
            
//             // Re-established eye contact - soft computing green state
//             videoContainer.classList.add('video-status-good');
//             videoContainer.classList.remove('video-status-bad');
//             videoContainer.classList.remove('video-status-warning');
            
//         } else {
//             indicator.className = 'eye-contact-indicator eye-contact-broken';
//             indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
            
//             const awayTime = this.cheatingDetection.lookingAwayDuration;
            
//             if (awayTime > 3000) {
//                 // Prolonged avoidance - red state
//                 videoContainer.classList.add('video-status-bad');
//                 videoContainer.classList.remove('video-status-good');
//                 videoContainer.classList.remove('video-status-warning');
//                 if (warning) warning.style.display = 'block';
//             } else if (awayTime > 1000) {
//                 // Soft gradient (yellow state) when they look away for just a little
//                 videoContainer.classList.add('video-status-warning');
//                 videoContainer.classList.remove('video-status-good');
//                 videoContainer.classList.remove('video-status-bad');
//                 if (warning) warning.style.display = 'none';
//             } else {
//                 // Neutral state buffer
//                 videoContainer.classList.remove('video-status-good');
//                 videoContainer.classList.remove('video-status-warning');
//                 videoContainer.classList.remove('video-status-bad');
//                 if (warning) warning.style.display = 'none';
//             }
//         }
//     }

//     detectCheatingPatterns(isLookingAtCamera) {
//         if (!isLookingAtCamera) {
//             this.cheatingDetection.lookingAwayDuration += 100;
//             if (this.cheatingDetection.lookingAwayDuration > 3000 && !this.cheatingDetection.hasFlaggedCurrentBreak) {
//                 this.cheatingDetection.eyeContactBreaks++;
//                 this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
//                 this.cheatingDetection.hasFlaggedCurrentBreak = true;
//             }
//         } else {
//             this.cheatingDetection.lookingAwayDuration = 0;
//             this.cheatingDetection.hasFlaggedCurrentBreak = false;
//         }
//     }

//     analyzeBodyLanguage(face) {
//         const headPose = this.estimateHeadPose(face);
//         const posture = this.analyzePosture(face);
//         this.bodyLanguageData.push({ timestamp: Date.now(), headPose, posture });
//         this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
//         this.performanceMetrics.bodyPosture = posture.score;
//         this.performanceMetrics.gestures = this.analyzeGestures();
//     }

//     estimateHeadPose(face) {
//         const nose = face.keypoints.find(p => p.name === 'noseTip');
//         if (nose) {
//             const tilt = (nose.x - 320) / 320;
//             return { tilt, isUpright: Math.abs(tilt) < 0.2 };
//         }
//         return { tilt: 0, isUpright: true };
//     }

//     analyzePosture(face) {
//         const headPose = this.estimateHeadPose(face);
//         return { isUpright: headPose.isUpright, score: headPose.isUpright ? 80 : 50 };
//     }

//     analyzeGestures() { return Math.random() * 30 + 60; }

//     calculateEyeContactScore() {
//         if (this.eyeContactData.length === 0) return 0;
//         const recent = this.eyeContactData.slice(-50);
//         return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
//     }

//     setupEventListeners() {
//         document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
//         document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
//         document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
//         const newUserBtn = document.getElementById('newUserBtn');
//         if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

//         document.querySelectorAll('.level-card').forEach(card => {
//             card.addEventListener('click', (e) => {
//                 if (e.target.closest('.force-unlock-btn')) {
//                     this.handleForceUnlock(card.dataset.level, card);
//                     return; 
//                 }
                
//                 const level = card.dataset.level;
//                 if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
//                     this.startInterview(level);
//                 }
//             });
//         });

//         document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
//         document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
//         document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
//         document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
//         document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
//         document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
//         document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
//         document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
        
//         // Setup Editor toggles
//         document.getElementById('openEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(true));
//         document.getElementById('closeEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(false));
//     }

//     handleForceUnlock(level, cardElement) {
//         if (cardElement.classList.contains('unlocking-card')) return;
        
//         cardElement.classList.add('unlocking-card');

//         // Play visual unlock animation on the icon
//         const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
//         if (icon) {
//             icon.classList.remove('fa-lock', 'text-gray-400');
//             icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
//         }

//         const btn = cardElement.querySelector('.force-unlock-btn');
//         if (btn) {
//             btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
//             btn.classList.replace('bg-blue-600', 'bg-green-500');
//             btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
//         }

//         setTimeout(() => {
//             if (btn) {
//                 btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
//             }
            
//             if (level === 'medium') this.unlockedLevels.medium = true;
//             if (level === 'hard') this.unlockedLevels.hard = true;
            
//             setTimeout(() => {
//                 cardElement.classList.remove('unlocking-card');
//                 this.updateLevelCards();
//             }, 500);
//         }, 1500);
//     }

//     setupSpeechRecognition() {
//         if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
//             const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//             this.recognition = new SpeechRecognition();
//             this.recognition.continuous = true;
//             this.recognition.interimResults = true;
//             this.recognition.lang = 'en-US';
//             this.recognition.onresult = (event) => {
//                 const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
//                 const textArea = document.getElementById('userResponse');
//                 if (textArea) textArea.value = transcript;
//                 this.analyzeLivePerformance(transcript);
//             };
//             this.recognition.onerror = () => this.stopRecording();
//         }
//     }

//     handleRegistration() {
//         const name = document.getElementById('userName').value;
//         const domain = document.getElementById('userDomain').value;
//         if (name && domain) {
//             this.currentUser = { name, domain, totalScore: 0 };
//             this.saveUserData();
//             this.showMainApp();
//         }
//     }

//     logout() {
//         if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
//             localStorage.removeItem('interviewPrepData');
//             this.currentUser = null;
//             this.scores = { easy: 0, medium: 0, hard: 0 };
//             window.location.reload();
//         }
//     }

//     showMainApp() {
//         document.getElementById('registrationModal').classList.add('hidden');
//         document.getElementById('mainApp').classList.remove('hidden');
//         document.getElementById('displayName').textContent = this.currentUser.name;
//         document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
//         document.getElementById('totalScore').textContent = this.calculateTotalScore();
//         this.showInstructions();
//     }

//     calculateTotalScore() {
//         return this.scores.easy + this.scores.medium + this.scores.hard;
//     }

//     getDomainDisplayName(domain) {
//         const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
//         return names[domain] || domain;
//     }

//     showInstructions() {
//         document.getElementById('instructionsSection').classList.remove('hidden');
//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.add('hidden');
//     }

//     showLevelSelection() {
//         document.getElementById('instructionsSection').classList.add('hidden');
//         document.getElementById('levelSelection').classList.remove('hidden');
//         this.updateLevelCards();
//     }

//     updateLevelCards() {
//         const mediumCard = document.querySelector('[data-level="medium"]');
//         const hardCard = document.querySelector('[data-level="hard"]');

//         if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
//             mediumCard.classList.remove('locked');
//             mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = mediumCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             mediumCard.classList.add('locked');
//             if (!mediumCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 mediumCard.appendChild(btn);
//             }
//         }

//         if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
//             hardCard.classList.remove('locked');
//             hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
//             const forceBtn = hardCard.querySelector('.force-unlock-btn');
//             if (forceBtn) forceBtn.classList.add('hidden');
            
//             const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
//             if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
//         } else {
//             hardCard.classList.add('locked');
//             if (!hardCard.querySelector('.force-unlock-btn')) {
//                 const btn = document.createElement('button');
//                 btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
//                 btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
//                 hardCard.appendChild(btn);
//             }
//         }
//     }

//     startInterview(level) {
//         this.currentLevel = level;
//         this.currentQuestionIndex = 0;
//         this.responses = [];
//         this.questions = this.getRandomQuestions(level);
        
//         this.toggleInterviewControls(false);
//         this.prepareInputEnvironment();

//         document.getElementById('levelSelection').classList.add('hidden');
//         document.getElementById('interviewSession').classList.remove('hidden');
//         document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
//         document.getElementById('totalQuestions').textContent = this.questions.length;
        
//         this.displayQuestion();
//     }
    
//     prepareInputEnvironment() {
//         const isSoftwareDev = this.currentUser.domain === 'software';
//         const isHigherLevel = this.currentLevel === 'medium' || this.currentLevel === 'hard';
//         const openEditorBtn = document.getElementById('openEditorBtn');
        
//         this.toggleEditorVisibility(false);
        
//         if (isSoftwareDev && isHigherLevel) {
//             openEditorBtn.classList.remove('hidden');
//         } else {
//             openEditorBtn.classList.add('hidden');
//         }
//     }
    
//     toggleEditorVisibility(showEditor) {
//         const codingEnv = document.getElementById('codingEnvironment');
//         const textEnv = document.getElementById('textEnvironment');
        
//         if (showEditor) {
//             codingEnv.classList.remove('hidden');
//             codingEnv.classList.add('flex');
            
//             textEnv.classList.add('hidden');
//             textEnv.classList.remove('flex');
            
//             document.getElementById('userCodeResponse').focus();
//         } else {
//             codingEnv.classList.add('hidden');
//             codingEnv.classList.remove('flex');
            
//             textEnv.classList.remove('hidden');
//             textEnv.classList.add('flex');
            
//             document.getElementById('userResponse').focus();
//         }
//     }

//     getRandomQuestions(level) {
//         const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
//         const counts = { easy: 5, medium: 8, hard: 10 };
//         const numQuestions = counts[level] || 5;
//         if (!domainQuestions || domainQuestions.length === 0) return ["Placeholder Question"];
//         return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
//     }

//     startTimer() {
//         if (this.timer) clearInterval(this.timer);
//         const durations = { easy: 300, medium: 900, hard: 1200 };
//         let timeRemaining = durations[this.currentLevel];
        
//         this.timer = setInterval(() => {
//             timeRemaining--;
//             const mins = Math.floor(timeRemaining / 60);
//             const secs = timeRemaining % 60;
//             const timerEl = document.getElementById('timeRemaining');
//             if (timerEl) {
//                 timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//                 if (timeRemaining <= 60) {
//                     timerEl.classList.add('text-red-500');
//                 } else {
//                     timerEl.classList.remove('text-red-500');
//                 }
//             }
//             if (timeRemaining <= 0) this.endInterview();
//         }, 1000);
//     }

//     displayQuestion() {
//         const question = this.questions[this.currentQuestionIndex];
//         document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
//         document.getElementById('questionDisplay').textContent = question;
        
//         const textResponse = document.getElementById('userResponse');
//         const codeResponse = document.getElementById('userCodeResponse');
//         if (textResponse) textResponse.value = '';
//         if (codeResponse) codeResponse.value = '';
//         this.toggleEditorVisibility(false);
        
//         if (question.includes('[CODING CHALLENGE]')) {
//              this.toggleEditorVisibility(true);
//         }
        
//         this.setAvatarState('thinking');
//         setTimeout(() => this.speakCurrentQuestion(), 1000);
//     }

//     setAvatarState(state) {
//         const avatar = document.getElementById('aiAvatar');
//         if (!avatar) return;
//         avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
//         if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
//         else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
//     }

//     speakCurrentQuestion() {
//         if (!this.isVideoActive) return; 
//         const question = this.questions[this.currentQuestionIndex];
//         if (!question) return;
//         window.speechSynthesis.cancel();
        
//         let speakableText = question.replace('[CODING CHALLENGE]', '').trim();
//         const utterance = new SpeechSynthesisUtterance(speakableText);
        
//         this.setAvatarState('speaking');
//         utterance.onend = () => this.setAvatarState('normal');
//         window.speechSynthesis.speak(utterance);
//     }

//     startRecording() { 
//         if (this.recognition) { 
//             this.recognition.start(); 
//             this.isRecording = true; 
//             document.getElementById('startRecording').classList.add('hidden'); 
//             document.getElementById('stopRecording').classList.remove('hidden'); 
//         } 
//     }
    
//     stopRecording() { 
//         if (this.recognition && this.isRecording) { 
//             this.recognition.stop(); 
//             this.isRecording = false; 
//             document.getElementById('startRecording').classList.remove('hidden'); 
//             document.getElementById('stopRecording').classList.add('hidden'); 
//         } 
//     }

//     analyzeLivePerformance(text) {
//         const words = text.split(' ').length;
//         this.performanceMetrics.speechQuality = Math.min(100, words * 2);
//         this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
//         this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
//         this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
//         this.performanceMetrics.honestyScore = this.calculateHonestyScore();
//     }

//     calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
//     calculateHonestyScore() { return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); }
//     calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

//     submitResponse() {
//         let response = '';
//         const codingEnv = document.getElementById('codingEnvironment');
        
//         if (!codingEnv.classList.contains('hidden')) {
//             response = document.getElementById('userCodeResponse') ? document.getElementById('userCodeResponse').value : '';
//         } else {
//             response = document.getElementById('userResponse') ? document.getElementById('userResponse').value : '';
//         }

//         if (response.trim() || response === '') {
//             this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
//             this.currentQuestionIndex++;
//             if (this.currentQuestionIndex < this.questions.length) {
//                 this.displayQuestion();
//             } else {
//                 this.endInterview();
//             }
//         }
//     }

//     skipQuestion() {
//         this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
//         this.currentQuestionIndex++;
//         if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
//         else this.endInterview();
//     }

//     async endInterview() {
//         clearInterval(this.timer);
//         this.stopRecording();
//         document.getElementById('interviewSession').classList.add('hidden');
//         document.getElementById('resultsSection').classList.remove('hidden');
        
//         const spinner = document.getElementById('backendLoadingSpinner');
//         const finalScoreDisplay = document.getElementById('finalScore');
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
        
//         if(spinner) spinner.classList.remove('hidden');
//         if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.add('opacity-50');
//         if(panel) panel.classList.add('hidden');

//         const combinedTranscripts = this.responses.map(r => r.answer).join(" ");
//         const interviewDurationSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        
//         const visualScore = this.calculateVisualScore(); 

//         const payload = {
//             transcript: combinedTranscripts,
//             duration_seconds: interviewDurationSeconds,
//             visual_score: visualScore,
//             eye_contact_breaks: this.cheatingDetection.eyeContactBreaks
//         };

//         try {
//             const response = await fetch('http://127.0.0.1:5000/api/analyze', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(payload)
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
            
//             if (data.status === 'success') {
//                 this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], data.scores.final_score);
//                 this.showResults(data.scores.final_score, data.scores.breakdown, data.insights);
//             } else {
//                throw new Error(data.error || 'Backend failed to process');
//             }

//         } catch (error) {
//             console.error("Error communicating with Python backend:", error);
//             const fallbackScore = this.calculateFallbackScore();
//             this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], fallbackScore);
//             this.showResults(fallbackScore, { "Visual Score (Fallback)": fallbackScore, "Audio Score": "N/A" }, ["Backend connection failed. Showing partial results."]);
//         } finally {
//             if(spinner) spinner.classList.add('hidden');
//             if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.remove('opacity-50');
//             this.saveUserData();
//             this.stopCamera();
//         }
//     }

//     calculateVisualScore() {
//         const eyeContactScore = this.performanceMetrics.eyeContact || 0;
//         const postureScore = this.performanceMetrics.bodyPosture || 0;
//         return Math.floor((eyeContactScore * 0.6) + (postureScore * 0.4));
//     }

//     calculateFallbackScore() {
//         const answeredQuestions = this.responses.filter(r => r.answer.trim() !== 'Skipped' && r.answer.trim() !== '').length;
//         if (answeredQuestions === 0) return 0;
//         const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2 || 0;
//         return Math.floor(base + (this.performanceMetrics.eyeContact * 0.2));
//     }

//     showResults(score, breakdown = {}, insights = []) {
//         document.getElementById('finalScore').textContent = score;
//         const term = this.getLinguisticTerm(score);
//         document.getElementById('scoreFuzzy').className = `fuzzy-indicator fuzzy-${term} ml-2`;
//         document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
//         document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
        
//         const panel = document.getElementById('comprehensiveBreakdownPanel');
//         const grid = document.getElementById('breakdownGrid');
//         const insightsList = document.getElementById('insightsList');
        
//         if (panel && grid && insightsList) {
//             panel.classList.remove('hidden');
            
//             grid.innerHTML = '';
//             for (const [key, value] of Object.entries(breakdown)) {
//                 let colorClass = 'text-green-400';
//                 if (typeof value === 'number') {
//                      if (value < 60) colorClass = 'text-red-400';
//                      else if (value < 80) colorClass = 'text-yellow-400';
//                 }
                
//                 grid.innerHTML += `
//                     <div class="bg-black bg-opacity-20 p-4 rounded-lg flex justify-between items-center border border-white border-opacity-10">
//                         <span class="text-white text-sm font-medium">${key}</span>
//                         <span class="${colorClass} font-bold text-xl">${value}${typeof value === 'number' ? '%' : ''}</span>
//                     </div>
//                 `;
//             }
            
//             insightsList.innerHTML = '';
//             if (insights.length > 0) {
//                  insights.forEach(insight => {
//                       insightsList.innerHTML += `<li class="mb-1">${insight}</li>`;
//                  });
//             } else {
//                  insightsList.innerHTML = `<li class="text-green-300">Great job! No major critical insights detected.</li>`;
//             }
//         }
//     }

//     getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
//     getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
//     getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
//     stopCamera() { 
//         if (this.videoStream) {
//             this.videoStream.getTracks().forEach(t => t.stop()); 
//         }
//         this.isVideoActive = false; 
//         const btn = document.getElementById('startCamera');
//         if (btn) {
//             btn.textContent = 'Start Camera';
//             btn.disabled = false;
//             btn.classList.remove('bg-gray-500');
//         }
//     }

//     retryLevel() { this.startInterview(this.currentLevel); }
//     backToHome() { this.showInstructions(); }
    
//     saveUserData() { 
//         localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
//     }
    
//     loadUserData() { 
//         const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
//         if (data && data.user) { 
//             this.currentUser = data.user; 
//             this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
//             this.showMainApp(); 
//         } else {
//             document.getElementById('registrationModal').classList.remove('hidden');
//             document.getElementById('mainApp').classList.add('hidden');
//         }
//     }
// }

// document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });


class InterviewPrepApp {
    constructor() {
        // 1. Initial State
        this.currentUser = null;
        this.currentLevel = null;
        this.currentQuestionIndex = 0;
        this.questions = [];
        this.responses = [];
        this.startTime = null;
        this.timer = null;
        this.recognition = null;
        this.isRecording = false;
        
        this.scores = {
            easy: 0,
            medium: 0,
            hard: 0
        };
        
        this.unlockedLevels = {
            easy: true,
            medium: false,
            hard: false
        };

        this.isVideoActive = false;
        this.frameInterval = null;
        this.eyeContactData = [];
        this.bodyLanguageData = [];
        
        this.cheatingDetection = {
            eyeContactBreaks: 0,
            lookingAwayDuration: 0,
            hasFlaggedCurrentBreak: false,
            suspiciousPatterns: []
        };

        // 3. Performance Metrics
        this.performanceMetrics = {
            speechQuality: 0,
            contentRelevance: 0,
            confidenceLevel: 0,
            eyeContact: 0,
            bodyPosture: 0,
            gestures: 0,
            timeManagement: 0,
            honestyScore: 0,
            engagement: 0
        };

        // 4. Unified Questions Database
        this.questionsDatabase = {
            software: {
                easy: ["Tell me about yourself and your programming journey.", "What programming languages are you most comfortable with?", "Describe a project you're proud of and what you learned from it.", "How do you approach debugging a problem?", "What do you enjoy most about coding?"],
                medium: [
                    "Explain the difference between REST and GraphQL APIs.", "How would you optimize a slow database query?", "Describe your experience with version control systems.", "How do you ensure code quality in your projects?", "Explain a time you had to learn a new technology quickly.", "What are the core principles of Object-Oriented Programming?", "How do you handle memory management in your preferred language?", "Describe your experience with CI/CD pipelines.",
                    "How do you handle error logging and monitoring in a production environment?", "Explain the concept of containerization and Docker.", "[CODING CHALLENGE] Write a function that returns the nth number in the Fibonacci sequence.", "[CODING CHALLENGE] In your preferred language, write a function that takes an array of integers and returns the two numbers that sum up to a specific target."
                ],
                hard: [
                    "Design a scalable architecture for a social media application.", "How would you handle a system that needs to process 1 million requests per second?", "Explain the trade-offs between microservices and monolithic architecture.", "How would you implement a real-time collaborative editing system?", "Describe your approach to system security and data protection.", "How would you design a distributed caching system?", "Explain the CAP theorem and its implications in a distributed database.", "How would you mitigate a DDoS attack on a critical web service?",
                    "Design a rate limiter for a public-facing API.", "Explain how you would architect a highly scalable chat application.", "[CODING CHALLENGE] Write a complete class to implement an LRU (Least Recently Used) Cache from scratch.", "[CODING CHALLENGE] Create a recursive function that flattens a deeply nested JSON object structure into a single-level dictionary of dot-notated key-value pairs."
                ]
            },
            marketing: {
                easy: ["What interests you about marketing?", "Describe a marketing campaign you admired.", "How do you stay updated with marketing trends?", "What social media platforms do you think are most effective?", "How would you promote a new product?"],
                medium: [
                    "How do you measure the success of a marketing campaign?", "Describe your experience with SEO and content marketing.", "How would you handle a marketing budget of $100,000?", "What strategies would you use to increase brand awareness?", "How do you use data analytics in marketing decisions?", "Describe a time a campaign didn't work and what you learned.", "How do you optimize an email marketing sequence?", "What is your approach to influencer marketing?",
                    "What is A/B testing and provide an example of how you used it.", "How do you establish a brand voice for a newly launched company?", "Explain the concept of marketing funnel optimization.", "How do you efficiently track and analyze competitor marketing strategies?"
                ],
                hard: [
                    "Design a comprehensive marketing strategy for a global product launch.", "How would you handle a PR crisis for a major brand?", "Explain how you would use AI and machine learning in marketing.", "Describe your approach to customer segmentation and personalization.", "How would you measure and optimize customer lifetime value?", "How would you penetrate a market entirely saturated by a dominant competitor?", "Design a multi-channel attribution model from scratch.", "Create a growth strategy demonstrating how to reduce Customer Acquisition Cost by 50%.",
                    "Design a viral marketing loop for a new consumer app.", "How would you allocate a $1,000,000 marketing budget strategically across multiple channels?", "Explain how to leverage predictive analytics in complex marketing campaigns.", "Develop a robust crisis communication plan for a major product recall."
                ]
            },
            finance: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
            healthcare: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
            education: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
            sales: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
            hr: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] },
            design: { easy: ["Placeholder"], medium: ["Placeholder"], hard: ["Placeholder"] }
        };

        this.init();
    }

    init() {
        this.injectAnimationStyles();
        this.setupEventListeners();
        this.setupSpeechRecognition();
        this.loadUserData();
    }
    
    injectAnimationStyles() {
        if (!document.getElementById('interview-prep-styles')) {
            const style = document.createElement('style');
            style.id = 'interview-prep-styles';
            style.textContent = `
                @keyframes unlockShake {
                    0% { transform: translateX(0); }
                    25% { transform: translateX(-4px) rotate(-3deg); }
                    50% { transform: translateX(4px) rotate(3deg); }
                    75% { transform: translateX(-4px) rotate(-3deg); }
                    100% { transform: translateX(0) rotate(0); }
                }
                @keyframes unlockOpen {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.3); color: #22c55e; }
                    100% { transform: scale(1); opacity: 0; }
                }
                @keyframes unlockGlow {
                    0% { box-shadow: 0 0 0 rgba(34, 197, 94, 0); border-color: transparent; }
                    50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); border-color: #22c55e; }
                    100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.2); border-color: #22c55e; }
                }
                .unlocking-card {
                    animation: unlockGlow 1.5s ease-out forwards;
                }
                .unlocking-card .force-unlock-btn {
                    animation: unlockShake 0.4s ease-in-out;
                    pointer-events: none;
                }
                .lock-icon-animate {
                    animation: unlockOpen 1s ease-in-out forwards !important;
                }
                /* Soft Computing visual box styles */
                .video-container {
                    border: 4px solid transparent;
                    transition: all 0.5s ease-in-out;
                }
                .video-status-good {
                    border-color: #10b981 !important;
                    box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
                }
                .video-status-warning {
                    border-color: #f59e0b !important;
                    box-shadow: 0 0 15px rgba(245, 158, 11, 0.5);
                }
                .video-status-bad {
                    border-color: #ef4444 !important;
                    box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
                }
            `;
            document.head.appendChild(style);
        }
    }



    async startCamera() {
        try {
            const video = document.getElementById('userVideo');
            this.videoStream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480, facingMode: 'user' }
            });
            video.srcObject = this.videoStream;
            this.isVideoActive = true;
            this.startFrameAnalysis(video);
            
            const btn = document.getElementById('startCamera');
            btn.textContent = 'Camera Active';
            btn.disabled = true;
            btn.classList.add('bg-gray-500');

            this.startTime = Date.now();
            this.startTimer();
            this.toggleInterviewControls(true);

            if (this.questions.length > 0) {
                this.speakCurrentQuestion();
            }

        } catch (error) {
            console.error('Camera access denied:', error);
            alert('Camera access is required. Please allow access.');
        }
    }

    toggleInterviewControls(isEnabled) {
        const submitBtn = document.getElementById('submitResponse');
        const skipBtn = document.getElementById('skipQuestion');
        
        if (submitBtn && skipBtn) {
            submitBtn.disabled = !isEnabled;
            skipBtn.disabled = !isEnabled;

            if (isEnabled) {
                submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
                skipBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            } else {
                submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
                skipBtn.classList.add('opacity-50', 'cursor-not-allowed');
            }
        }
    }

    startFrameAnalysis(video) {
        if (!this.isVideoActive) return;
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Analyze frame every 500ms instead of 60 FPS to avoid clogging Python API
        this.frameInterval = setInterval(async () => {
            if (video.readyState === 4 && this.isVideoActive) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                
                // Get Base64 image
                const imageData = canvas.toDataURL('image/jpeg', 0.5); // compress slightly
                
                try {
                    const response = await fetch('http://127.0.0.1:5000/api/process_frame', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ image: imageData })
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        if (data.status === 'success') {
                            this.handleBackendVisualData(data.is_looking, data.posture_score);
                        }
                    }
                } catch (error) {
                    console.error("Frame analysis failed:", error);
                }
            }
        }, 500);
    }
    
    handleBackendVisualData(isLookingAtCamera, postureScore) {
        this.eyeContactData.push({ timestamp: Date.now(), isLookingAtCamera });
        this.performanceMetrics.bodyPosture = postureScore;
        this.performanceMetrics.eyeContact = this.calculateEyeContactScore();
        
        this.detectCheatingPatterns(isLookingAtCamera);
        this.updateEyeContactIndicator(isLookingAtCamera, this.cheatingDetection.lookingAwayDuration);
    }

    calculateEyeContactScore() {
        if (this.eyeContactData.length === 0) return 0;
        const recent = this.eyeContactData.slice(-50); // Look at recent 50 frames
        return (recent.filter(d => d.isLookingAtCamera).length / recent.length) * 100;
    }
    
    detectCheatingPatterns(isLookingAtCamera) {
        if (!isLookingAtCamera) {
            this.cheatingDetection.lookingAwayDuration += 500; // Interval is 500ms
            if (this.cheatingDetection.lookingAwayDuration > 3000 && !this.cheatingDetection.hasFlaggedCurrentBreak) {
                this.cheatingDetection.eyeContactBreaks++;
                this.cheatingDetection.suspiciousPatterns.push({ timestamp: Date.now(), type: 'prolonged_eye_avoidance' });
                this.cheatingDetection.hasFlaggedCurrentBreak = true;
            }
        } else {
            this.cheatingDetection.lookingAwayDuration = 0;
            this.cheatingDetection.hasFlaggedCurrentBreak = false;
        }
    }



    // Bounding Box Logic applying soft thresholds (green / yellow / red bounds)
    updateEyeContactIndicator(isLookingAtCamera, lookingAwayDuration = 0) {
        const indicator = document.getElementById('eyeContactIndicator');
        const warning = document.getElementById('cheatingWarning');
        const videoContainer = document.querySelector('.video-container');
        
        if (!indicator || !videoContainer) return;

        if (isLookingAtCamera) {
            indicator.className = 'eye-contact-indicator eye-contact-good';
            indicator.innerHTML = '<i class="fas fa-eye mr-1"></i>Eye Contact: Good';
            if (warning) warning.style.display = 'none';
            
            // Re-established eye contact - soft computing green state
            videoContainer.classList.add('video-status-good');
            videoContainer.classList.remove('video-status-bad');
            videoContainer.classList.remove('video-status-warning');
            
        } else {
            indicator.className = 'eye-contact-indicator eye-contact-broken';
            indicator.innerHTML = '<i class="fas fa-eye-slash mr-1"></i>Eye Contact: Broken';
            
            const awayTime = lookingAwayDuration;
            
            if (awayTime > 3000) {
                // Prolonged avoidance - red state
                videoContainer.classList.add('video-status-bad');
                videoContainer.classList.remove('video-status-good');
                videoContainer.classList.remove('video-status-warning');
                if (warning) warning.style.display = 'block';
            } else if (awayTime > 1000) {
                // Soft gradient (yellow state) when they look away for just a little
                videoContainer.classList.add('video-status-warning');
                videoContainer.classList.remove('video-status-good');
                videoContainer.classList.remove('video-status-bad');
                if (warning) warning.style.display = 'none';
            } else {
                // Neutral state buffer
                videoContainer.classList.remove('video-status-good');
                videoContainer.classList.remove('video-status-warning');
                videoContainer.classList.remove('video-status-bad');
                if (warning) warning.style.display = 'none';
            }
        }
    }

    setupEventListeners() {
        document.getElementById('registrationForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleRegistration(); });
        document.getElementById('startPracticeBtn').addEventListener('click', () => this.showLevelSelection());
        document.getElementById('backToInstructions').addEventListener('click', () => this.showInstructions());
        
        const newUserBtn = document.getElementById('newUserBtn');
        if (newUserBtn) { newUserBtn.addEventListener('click', () => this.logout()); }

        document.querySelectorAll('.level-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.force-unlock-btn')) {
                    this.handleForceUnlock(card.dataset.level, card);
                    return; 
                }
                
                const level = card.dataset.level;
                if (!card.classList.contains('locked') && !card.classList.contains('unlocking-card')) {
                    this.startInterview(level);
                }
            });
        });

        document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
        document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
        document.getElementById('speakQuestion').addEventListener('click', () => this.speakCurrentQuestion());
        document.getElementById('startCamera').addEventListener('click', () => this.startCamera());
        document.getElementById('submitResponse').addEventListener('click', () => this.submitResponse());
        document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
        document.getElementById('retryLevel').addEventListener('click', () => this.retryLevel());
        document.getElementById('backToHome').addEventListener('click', () => this.backToHome());
        
        // Setup Editor toggles
        document.getElementById('openEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(true));
        document.getElementById('closeEditorBtn').addEventListener('click', () => this.toggleEditorVisibility(false));
    }

    handleForceUnlock(level, cardElement) {
        if (cardElement.classList.contains('unlocking-card')) return;
        
        cardElement.classList.add('unlocking-card');

        // Play visual unlock animation on the icon
        const icon = cardElement.querySelector('.fa-lock') || cardElement.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-lock', 'text-gray-400');
            icon.classList.add('fa-unlock', 'lock-icon-animate', 'text-green-500');
        }

        const btn = cardElement.querySelector('.force-unlock-btn');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Unlocking...';
            btn.classList.replace('bg-blue-600', 'bg-green-500');
            btn.classList.replace('hover:bg-blue-700', 'hover:bg-green-600');
        }

        setTimeout(() => {
            if (btn) {
                btn.innerHTML = '<i class="fas fa-check mr-1"></i> Unlocked';
            }
            
            if (level === 'medium') this.unlockedLevels.medium = true;
            if (level === 'hard') this.unlockedLevels.hard = true;
            
            setTimeout(() => {
                cardElement.classList.remove('unlocking-card');
                this.updateLevelCards();
            }, 500);
        }, 1500);
    }

    setupSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';
            this.recognition.onresult = (event) => {
                const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
                const textArea = document.getElementById('userResponse');
                if (textArea) textArea.value = transcript;
                this.analyzeLivePerformance(transcript);
            };
            this.recognition.onerror = () => this.stopRecording();
        }
    }

    handleRegistration() {
        const name = document.getElementById('userName').value;
        const domain = document.getElementById('userDomain').value;
        if (name && domain) {
            this.currentUser = { name, domain, totalScore: 0 };
            this.saveUserData();
            this.showMainApp();
        }
    }

    logout() {
        if (confirm("Are you sure you want to start as a new user? This will clear your current progress.")) {
            localStorage.removeItem('interviewPrepData');
            this.currentUser = null;
            this.scores = { easy: 0, medium: 0, hard: 0 };
            window.location.reload();
        }
    }

    showMainApp() {
        document.getElementById('registrationModal').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        document.getElementById('displayName').textContent = this.currentUser.name;
        document.getElementById('displayDomain').textContent = this.getDomainDisplayName(this.currentUser.domain);
        document.getElementById('totalScore').textContent = this.calculateTotalScore();
        this.showInstructions();
    }

    calculateTotalScore() {
        return this.scores.easy + this.scores.medium + this.scores.hard;
    }

    getDomainDisplayName(domain) {
        const names = { software: 'Software Development', marketing: 'Marketing', finance: 'Finance', healthcare: 'Healthcare', education: 'Education', sales: 'Sales', hr: 'Human Resources', design: 'Design' };
        return names[domain] || domain;
    }

    showInstructions() {
        document.getElementById('instructionsSection').classList.remove('hidden');
        document.getElementById('levelSelection').classList.add('hidden');
        document.getElementById('interviewSession').classList.add('hidden');
        document.getElementById('resultsSection').classList.add('hidden');
    }

    showLevelSelection() {
        document.getElementById('instructionsSection').classList.add('hidden');
        document.getElementById('levelSelection').classList.remove('hidden');
        this.updateLevelCards();
    }

    updateLevelCards() {
        const mediumCard = document.querySelector('[data-level="medium"]');
        const hardCard = document.querySelector('[data-level="hard"]');

        if (this.scores.easy >= 80 || this.unlockedLevels.medium) {
            mediumCard.classList.remove('locked');
            mediumCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
            const forceBtn = mediumCard.querySelector('.force-unlock-btn');
            if (forceBtn) forceBtn.classList.add('hidden');
            
            const icon = mediumCard.querySelector('i.fa-lock, i.fa-unlock');
            if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
        } else {
            mediumCard.classList.add('locked');
            if (!mediumCard.querySelector('.force-unlock-btn')) {
                const btn = document.createElement('button');
                btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
                btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
                mediumCard.appendChild(btn);
            }
        }

        if (this.scores.medium >= 80 || this.unlockedLevels.hard) {
            hardCard.classList.remove('locked');
            hardCard.querySelector('.level-status').innerHTML = '<span class="bg-green-500 text-white px-2 py-1 rounded text-xs">Available</span>';
            const forceBtn = hardCard.querySelector('.force-unlock-btn');
            if (forceBtn) forceBtn.classList.add('hidden');
            
            const icon = hardCard.querySelector('i.fa-lock, i.fa-unlock');
            if (icon) icon.className = 'fas fa-unlock text-green-500 text-3xl mb-4';
        } else {
            hardCard.classList.add('locked');
            if (!hardCard.querySelector('.force-unlock-btn')) {
                const btn = document.createElement('button');
                btn.className = 'force-unlock-btn w-full mt-3 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md';
                btn.innerHTML = '<i class="fas fa-key mr-1"></i> Demo: Force Unlock';
                hardCard.appendChild(btn);
            }
        }
    }

    startInterview(level) {
        this.currentLevel = level;
        this.currentQuestionIndex = 0;
        this.responses = [];
        this.questions = this.getRandomQuestions(level);
        
        this.toggleInterviewControls(false);
        this.prepareInputEnvironment();

        document.getElementById('levelSelection').classList.add('hidden');
        document.getElementById('interviewSession').classList.remove('hidden');
        document.getElementById('currentLevel').textContent = level.charAt(0).toUpperCase() + level.slice(1);
        document.getElementById('totalQuestions').textContent = this.questions.length;
        
        this.displayQuestion();
    }
    
    prepareInputEnvironment() {
        const isSoftwareDev = this.currentUser.domain === 'software';
        const isHigherLevel = this.currentLevel === 'medium' || this.currentLevel === 'hard';
        const openEditorBtn = document.getElementById('openEditorBtn');
        
        this.toggleEditorVisibility(false);
        
        if (isSoftwareDev && isHigherLevel) {
            openEditorBtn.classList.remove('hidden');
        } else {
            openEditorBtn.classList.add('hidden');
        }
    }
    
    toggleEditorVisibility(showEditor) {
        const codingEnv = document.getElementById('codingEnvironment');
        const textEnv = document.getElementById('textEnvironment');
        
        if (showEditor) {
            codingEnv.classList.remove('hidden');
            codingEnv.classList.add('flex');
            
            textEnv.classList.add('hidden');
            textEnv.classList.remove('flex');
            
            document.getElementById('userCodeResponse').focus();
        } else {
            codingEnv.classList.add('hidden');
            codingEnv.classList.remove('flex');
            
            textEnv.classList.remove('hidden');
            textEnv.classList.add('flex');
            
            document.getElementById('userResponse').focus();
        }
    }

    getRandomQuestions(level) {
        const domainQuestions = this.questionsDatabase[this.currentUser.domain][level];
        const counts = { easy: 5, medium: 8, hard: 10 };
        const numQuestions = counts[level] || 5;
        if (!domainQuestions || domainQuestions.length === 0) return ["Placeholder Question"];
        return [...domainQuestions].sort(() => 0.5 - Math.random()).slice(0, numQuestions);
    }

    startTimer() {
        if (this.timer) clearInterval(this.timer);
        const durations = { easy: 300, medium: 900, hard: 1200 };
        let timeRemaining = durations[this.currentLevel];
        
        this.timer = setInterval(() => {
            timeRemaining--;
            const mins = Math.floor(timeRemaining / 60);
            const secs = timeRemaining % 60;
            const timerEl = document.getElementById('timeRemaining');
            if (timerEl) {
                timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
                if (timeRemaining <= 60) {
                    timerEl.classList.add('text-red-500');
                } else {
                    timerEl.classList.remove('text-red-500');
                }
            }
            if (timeRemaining <= 0) this.endInterview();
        }, 1000);
    }

    displayQuestion() {
        this.stopRecording();
        const question = this.questions[this.currentQuestionIndex];
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
        document.getElementById('questionDisplay').textContent = question;
        
        const textResponse = document.getElementById('userResponse');
        const codeResponse = document.getElementById('userCodeResponse');
        if (textResponse) textResponse.value = '';
        if (codeResponse) codeResponse.value = '';
        this.toggleEditorVisibility(false);
        
        if (question.includes('[CODING CHALLENGE]')) {
             this.toggleEditorVisibility(true);
        }
        
        this.setAvatarState('thinking');
        setTimeout(() => this.speakCurrentQuestion(), 1000);
    }

    setAvatarState(state) {
        const avatar = document.getElementById('aiAvatar');
        if (!avatar) return;
        avatar.className = 'ai-avatar mx-auto mb-4 transition-all duration-300';
        if (state === 'speaking') avatar.classList.add('speaking', 'ring-4', 'ring-blue-400', 'shadow-lg');
        else if (state === 'thinking') avatar.classList.add('thinking', 'opacity-80', 'grayscale-[30%]');
    }

    speakCurrentQuestion() {
        if (!this.isVideoActive) return; 
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;
        window.speechSynthesis.cancel();
        
        let speakableText = question.replace('[CODING CHALLENGE]', '').trim();
        const utterance = new SpeechSynthesisUtterance(speakableText);
        
        this.setAvatarState('speaking');
        utterance.onend = () => this.setAvatarState('normal');
        window.speechSynthesis.speak(utterance);
    }

    startRecording() { 
        if (this.recognition) { 
            this.recognition.start(); 
            this.isRecording = true; 
            document.getElementById('startRecording').classList.add('hidden'); 
            document.getElementById('stopRecording').classList.remove('hidden'); 
        } 
    }
    
    stopRecording() { 
        if (this.recognition && this.isRecording) { 
            this.recognition.stop(); 
            this.isRecording = false; 
            document.getElementById('startRecording').classList.remove('hidden'); 
            document.getElementById('stopRecording').classList.add('hidden'); 
        } 
    }

    analyzeLivePerformance(text) {
        const words = text.split(' ').length;
        this.performanceMetrics.speechQuality = Math.min(100, words * 2);
        this.performanceMetrics.contentRelevance = this.calculateRelevance(text);
        this.performanceMetrics.confidenceLevel = Math.min(100, words * 1.5);
        this.performanceMetrics.timeManagement = this.calculateTimeScore(Math.floor((Date.now() - this.startTime) / 1000));
        this.performanceMetrics.honestyScore = this.calculateHonestyScore();
    }

    calculateTimeScore(time) { if (time < 10) return 90; if (time < 20) return 70; return 40; }
    calculateHonestyScore() { 
        return Math.max(0, this.performanceMetrics.eyeContact - (this.cheatingDetection.eyeContactBreaks * 10)); 
    }
    calculateRelevance(text) { return text.length > 50 ? 80 : 40; }

    submitResponse() {
        this.stopRecording();
        let response = '';
        const codingEnv = document.getElementById('codingEnvironment');
        
        if (!codingEnv.classList.contains('hidden')) {
            response = document.getElementById('userCodeResponse') ? document.getElementById('userCodeResponse').value : '';
        } else {
            response = document.getElementById('userResponse') ? document.getElementById('userResponse').value : '';
        }

        if (response.trim() || response === '') {
            this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: response });
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex < this.questions.length) {
                this.displayQuestion();
            } else {
                this.endInterview();
            }
        }
    }

    skipQuestion() {
        this.stopRecording();
        this.responses.push({ question: this.questions[this.currentQuestionIndex], answer: 'Skipped' });
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.questions.length) this.displayQuestion();
        else this.endInterview();
    }

    async endInterview() {
        clearInterval(this.timer);
        this.stopRecording();
        document.getElementById('interviewSession').classList.add('hidden');
        document.getElementById('resultsSection').classList.remove('hidden');
        
        const spinner = document.getElementById('backendLoadingSpinner');
        const finalScoreDisplay = document.getElementById('finalScore');
        const panel = document.getElementById('comprehensiveBreakdownPanel');
        
        if(spinner) spinner.classList.remove('hidden');
        if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.add('opacity-50');
        if(panel) panel.classList.add('hidden');

        const combinedTranscripts = this.responses.map(r => r.answer).join(" ");
        const interviewDurationSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        
        const visualScore = this.calculateVisualScore();

        const payload = {
            transcript: combinedTranscripts,
            duration_seconds: interviewDurationSeconds,
            visual_score: visualScore,
            eye_contact_breaks: this.cheatingDetection.eyeContactBreaks
        };

        try {
            const response = await fetch('http://127.0.0.1:5000/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.status === 'success') {
                this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], data.scores.final_score);
                this.showResults(data.scores.final_score, data.scores.breakdown, data.insights);
            } else {
               throw new Error(data.error || 'Backend failed to process');
            }

        } catch (error) {
            console.error("Error communicating with Python backend:", error);
            const fallbackScore = this.calculateFallbackScore();
            this.scores[this.currentLevel] = Math.max(this.scores[this.currentLevel], fallbackScore);
            this.showResults(fallbackScore, { "Visual Score (Fallback)": fallbackScore, "Audio Score": "N/A" }, ["Backend connection failed. Showing partial results."]);
        } finally {
            if(spinner) spinner.classList.add('hidden');
            if(finalScoreDisplay) finalScoreDisplay.parentElement.classList.remove('opacity-50');
            this.saveUserData();
            this.stopCamera();
        }
    }

    calculateVisualScore() {
        const eyeContactScore = this.performanceMetrics.eyeContact || 0;
        const postureScore = this.performanceMetrics.bodyPosture || 0;
        return Math.floor((eyeContactScore * 0.6) + (postureScore * 0.4));
    }

    calculateFallbackScore() {
        const answeredQuestions = this.responses.filter(r => r.answer.trim() !== 'Skipped' && r.answer.trim() !== '').length;
        if (answeredQuestions === 0) return 0;
        const base = (this.performanceMetrics.speechQuality + this.performanceMetrics.contentRelevance) / 2 || 0;
        const eyeContact = this.performanceMetrics.eyeContact || 0;
        return Math.floor(base + (eyeContact * 0.2));
    }

    showResults(score, breakdown = {}, insights = []) {
        document.getElementById('finalScore').textContent = score;
        const term = this.getLinguisticTerm(score);
        document.getElementById('scoreFuzzy').className = `fuzzy-indicator fuzzy-${term} ml-2`;
        document.getElementById('scoreFuzzy').textContent = this.getLinguisticLabel(term);
        document.getElementById('performanceMessage').textContent = this.getFuzzyPerformanceMessage(score);
        
        const panel = document.getElementById('comprehensiveBreakdownPanel');
        const grid = document.getElementById('breakdownGrid');
        const insightsList = document.getElementById('insightsList');
        
        if (panel && grid && insightsList) {
            panel.classList.remove('hidden');
            
            grid.innerHTML = '';
            for (const [key, value] of Object.entries(breakdown)) {
                let colorClass = 'text-green-400';
                if (typeof value === 'number') {
                     if (value < 60) colorClass = 'text-red-400';
                     else if (value < 80) colorClass = 'text-yellow-400';
                }
                
                grid.innerHTML += `
                    <div class="bg-black bg-opacity-20 p-4 rounded-lg flex justify-between items-center border border-white border-opacity-10">
                        <span class="text-white text-sm font-medium">${key}</span>
                        <span class="${colorClass} font-bold text-xl">${value}${typeof value === 'number' ? '%' : ''}</span>
                    </div>
                `;
            }
            
            insightsList.innerHTML = '';
            if (insights.length > 0) {
                 insights.forEach(insight => {
                      insightsList.innerHTML += `<li class="mb-1">${insight}</li>`;
                 });
            } else {
                 insightsList.innerHTML = `<li class="text-green-300">Great job! No major critical insights detected.</li>`;
            }
        }
    }

    getLinguisticTerm(score) { if (score > 80) return 'excellent'; if (score > 60) return 'good'; return 'poor'; }
    getLinguisticLabel(term) { return term.charAt(0).toUpperCase() + term.slice(1); }
    getFuzzyPerformanceMessage(score) { return score > 80 ? "🌟 Outstanding performance!" : "📚 Keep practicing!"; }
    
    stopCamera() { 
        if (this.frameInterval) {
            clearInterval(this.frameInterval);
        }
        if (this.videoStream) {
            this.videoStream.getTracks().forEach(t => t.stop()); 
        }
        this.isVideoActive = false; 
        const btn = document.getElementById('startCamera');
        if (btn) {
            btn.textContent = 'Start Camera';
            btn.disabled = false;
            btn.classList.remove('bg-gray-500');
        }
    }

    retryLevel() { this.startInterview(this.currentLevel); }
    backToHome() { this.showInstructions(); }
    
    saveUserData() { 
        localStorage.setItem('interviewPrepData', JSON.stringify({ user: this.currentUser, scores: this.scores })); 
    }
    
    loadUserData() { 
        const data = JSON.parse(localStorage.getItem('interviewPrepData')); 
        if (data && data.user) { 
            this.currentUser = data.user; 
            this.scores = data.scores || { easy: 0, medium: 0, hard: 0 }; 
            this.showMainApp(); 
        } else {
            document.getElementById('registrationModal').classList.remove('hidden');
            document.getElementById('mainApp').classList.add('hidden');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => { new InterviewPrepApp(); });
