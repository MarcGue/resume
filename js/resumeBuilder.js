var HTMLworkArticle = `<article class="entry">
                            <h3>%workTitle%</h3>
                            <p class="entry-dates">%workDates%</p>
                            <p class="entry-org">%workCompanyName%</p>
                            <div class="entry-body">%workDescription%</div>
                       </article>`;

var HTMLeducationArticle = `<article class="entry">
                                <h3>%educationTitle%</h3>
                                <p class="entry-dates">%educationDates%</p>
                                <p class="entry-org">%educationCompanyName%</p>
                                <div class="entry-body">%educationDescription%</div>
                            </article>`;

var HTMLarticle = `<article class="badge-list"></article>`;

var HTMLbadge = `<span class="badge">%data%</span>`;

var resume = {
    profile: `Seit über 15 Jahren arbeite ich an der Schnittstelle von IT-Architektur, Beratung und technischer Führung im regulierten Banken- und Versicherungssektor – mit dem Fokus, Technologie und KI praxisnah im Unternehmensalltag einzusetzen.`,
    jobs: [{
        title: 'Technical Lead & Lead IT Consultant',
        dates: '05/2018 - heute',
        companyName: 'Cegeka Deutschland GmbH',
        description: `
        <p>
            Technische Führung, Beratung und Projektumsetzung im Banken- und Versicherungssektor (DACH).
        </p>
        <ul>
            <li>Technical Lead für eine interne KI-gestützte Plattform für Mitarbeiterprofile und Matching</li>
            <li>Ehemals Technical Product Owner für den Value Stream „Document Management“ bei einer deutschen Bank</li>
            <li>Architektur- und Delivery-Steuerung für digitale Versicherungsantragsstrecken (50 % schnellere Erstellung neuer Produkte)</li>
            <li>Teamführung, Recruiting, Kundenmanagement und Mentoring von IT-Consultants</li>
        </ul>`
    }, {
        title: 'Software Engineer',
        dates: '10/2016 - 04/2018',
        companyName: 'adesso AG, Nürnberg',
        description: `
        <p>
            Bei der adesso AG war ich als Consultant in unterschiedlichen Projekten tätig. Im Rahmen dieser Tätigkeit habe ich folgende Projekte umgesetzt:
        </p>
        <ul>
            <li>Implementierung einer Softwarelösung zum Verwalten und Vertreiben von Mietwagen (J2EE, AngularJS, Javascript, Typo3, Docker)</li>
            <li>Implementierung eines Callcenter Clients, mit dessen Hilfe eine Bank ihre telefonischen Kunden betreut (Spring, Apache Wicket)</li>
            <li>Implementierung einer Plattform zum Verwalten von landwirtschaftlichen Betrieben (OSGi, Spring Boot, AngularJS, Docker)</li>
        </ul>`
    }, {
        title: 'Software Engineer',
        dates: '02/2011 - 10/2016',
        companyName: 'Peak Solution GmbH, Nürnberg',
        description: `
        <p>
            Bei der Peak Solution GmbH war ich als Software Engineer im Geschäftsbereich Versuchs- und Messdatenmanagement tätig. Im Rahmen meiner Tätigkeit für die Kunden führte ich folgende Aufgaben aus:
        </p>
        <ul>
            <li>Unterstützung beim Erstellen von Fachkonzepten und Softwarespezifikationen</li>
            <li>Implementierung von Softwarelösungen für Messdatenmanagement und Versuchsteileverwaltung mit Java, Eclipse RCP, OSGi, Hibernate, Spring, Swing, JavaEE, Vaadin, etc.</li>
            <li>Erstellen von Testkonzepten und Durchführen von Tests</li>
            <li>Inbetriebnahme von Lösungen</li>
            <li>Fehlerbeseitigung und Problembehandlung innerhalb von Softwarelösungen</li>
        </ul>`
    }, {
        title: 'Technischer Assistent',
        dates: '07/2010 - 02/2011',
        companyName: 'DFMG Deutsche Funkturm GmbH, Nürnberg',
        description: `
        <p>
            Bei der DFMG Deutsche Funkturm GmbH habe ich als technischer Assistent im Rahmen meiner Tätigkeit folgende Aufgaben ausgeführt:
        </p>
        <ul>
            <li>Verwaltung von Funktürmen und deren Standorte</li>
            <li>Bereitstellung von Bauplänen für Neu- und Ausbau von Funktürmen</li>
            <li>Datenpflege in SAP und diversen anderen EDV-Programmen</li>
        </ul>`
    }, {
        title: 'IT-Systemkaufmann (Ausbildung)',
        dates: '09/2007 - 07/2010',
        companyName: 'Deutsche Telekom AG, Nürnberg',
        description: `
        <p>
            Bei der Deutschen Telekom AG absolvierte ich meine Ausbildung zum IT-Systemkaufmann. Durch mehrere halbjährliche Einsätze in den folgenden Ressorts konnte ich unterschiedliche Erfahrungen aus der Praxis sammeln:
        </p>
        <ul>
            <li>T-Systems - Assistent im Großkundenvertrieb</li>
            <li>Technischer Service - Anschlussschaltung und Fehlerbehandlung</li>
            <li>Telekom Shop - Vertrieb direkt am Kunden</li>
            <li>Projektmanagement - Aufsetzen und Befüllen eines internen Wikis</li>
        </ul>`
    }],
    trainings: [{
        title: 'Certified ScrumMaster (CSM)',
        dates: '2018',
        companyName: 'Scrum Alliance',
        description: `
        <p>Zertifizierung zum Certified ScrumMaster (CSM).</p>`
    }, {
        title: 'Blockchain Developer Nanodegree',
        dates: '2021',
        companyName: 'Udacity',
        description: `
        <p>Abzuschließende Projekte des Nanodegrees:</p>
        <ul>
            <li>Notaryservice - Basic Blockchain knowledge</li>
            <li>SupplyChain - From the bean to Coffee</li>
            <li>Flightsurety - Flight insurance</li>
            <li>RealEstate - NFT's for Real Estate</li>
        </ul>`
    }, {
        title: 'Front-End Web Developer Nanodegree',
        dates: '2017',
        companyName: 'Udacity',
        description: `
        <p>Abzuschließende Projekte des Nanodegrees:</p>
        <ul>
            <li>Erstellen einer Portfolio Seite</li>
            <li>Erstellen eines Online Lebenslaufs</li>
            <li>Erstellen eines Arcade Game Klons</li>
            <li>Optimierung einer Website</li>
            <li>Erstellen einer Nachbarschaftskarte</li>
            <li>Schreiben von Tests eines Feed Readers</li>
        </ul>`
    }, {
        title: 'Geprüfter Java Entwickler',
        dates: '2010 - 2011',
        companyName: 'Hamburger Akademie für Fernstudien',
        description: `
        <ul>
            <li>Einführung in Java und in das Entwicklungswerkzeug (Eclipse)</li>
            <li>Java-Applikationen</li>
            <li>Java, Datenbanken und SQL</li>
            <li>Praktische Fallstudie "Applet-Programmierung"</li>
            <li>Praktische Fallstudie "Applikationsentwicklung"</li>
            <li>Praktische Fallstudie "Datenbankanbindung"</li>
        </ul>`
    }],
    frameworks: [
        'IT Strategy & Technology Leadership',
        'AI Transformation & Agent Workflows',
        'Enterprise Architecture',
        'Technical Product Ownership',
        'Banking & Insurance IT (DACH)',
        'Agile Delivery (Scrum, Kanban)'
    ],
    tools: [
        'OpenAI',
        'Claude',
        'Grok',
        'n8n',
        'AWS',
        'GCP',
        'Azure',
        'Scrum',
        'Kanban'
    ],
    displayWork: function () {
        resume.jobs.forEach(function (job) {
            var formattedWorkArticle = HTMLworkArticle.replace('%workTitle%', job.title);
            formattedWorkArticle = formattedWorkArticle.replace('%workDates%', job.dates);
            formattedWorkArticle = formattedWorkArticle.replace('%workCompanyName%', job.companyName);
            formattedWorkArticle = formattedWorkArticle.replace('%workDescription%', job.description);
            $('#work').append(formattedWorkArticle);
        });
    },
    displayEducation: function () {
        resume.trainings.forEach(function (training) {
            var formattedEducationArticle = HTMLeducationArticle.replace('%educationTitle%', training.title);
            formattedEducationArticle = formattedEducationArticle.replace('%educationDates%', training.dates);
            formattedEducationArticle = formattedEducationArticle.replace('%educationCompanyName%', training.companyName);
            formattedEducationArticle = formattedEducationArticle.replace('%educationDescription%', training.description);
            $('#education').append(formattedEducationArticle);
        });
    },
    displayFrameworks: function () {
        $('#frameworks h2').after(HTMLarticle);
        resume.frameworks.forEach(function (framework) {
            var formattedFramework = HTMLbadge.replace('%data%', framework);
            $('#frameworks article').append(formattedFramework);
        });
    },
    displayTools: function () {
        $('#tools h2').after(HTMLarticle);
        resume.tools.forEach(function (tool) {
            var formattedTool = HTMLbadge.replace('%data%', tool);
            $('#tools article').append(formattedTool);
        });
    }
};

resume.displayWork();
resume.displayEducation();
resume.displayFrameworks();
resume.displayTools();

$('#print-resume').on('click', function () {
    window.print();
});
