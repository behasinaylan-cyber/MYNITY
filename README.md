# MYNITY
reseau social

<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NovaStudio — Plateforme Créative</title>
  <link rel="stylesheet" href="style.css" />
  <!-- Icônes Lucide pour habiller l'interface -->
  <script src="https://unpkg.com"></script>
</head>
<body>

  <div class="app-shell">
    <!-- Voile sombre mobile -->
    <div class="mobile-scrim" id="mobileScrim"></div>

    <!-- BARRE LATÉRALE (SIDEBAR) -->
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <div class="brand-mark">
          <i data-lucide="sparkles"></i>
        </div>
        <span>NOVA<b class="brand-dot">.</b></span>
      </div>

      <div class="sidebar-label">NAVIGATION</div>
      <nav class="nav-list">
        <button class="nav-item active" data-target="page-feed">
          <i data-lucide="compass"></i>
          <span>Explorer</span>
          <span class="nav-arrow">›</span>
        </button>
        <button class="nav-item" data-target="page-create">
          <i data-lucide="folder-plus"></i>
          <span>Créer & Projets</span>
        </button>
        <button class="nav-item" data-target="page-account">
          <i data-lucide="user"></i>
          <span>Mon Compte</span>
        </button>
      </nav>

      <div class="sidebar-spacer"></div>

      <div class="sidebar-note">
        <i data-lucide="zap"></i>
        <div>
          <b>Espace Studio v2</b>
          <span>Synchronisation cloud et partage instantané activés.</span>
        </div>
      </div>

      <div class="sidebar-bottom">
        <div class="mini-profile" onclick="switchPage('page-account')">
          <div class="avatar avatar-small">AL</div>
          <div class="mini-user">
            <b>Alex Laurent</b>
            <span>@alex.design</span>
          </div>
          <button class="icon-btn" title="Paramètres">
            <i data-lucide="settings" size="16"></i>
          </button>
        </div>

        <div style="margin-top: 10px;">
          <button class="sidebar-login" id="openAuthBtn">
            <span>Connexion / Inscription</span>
            <i data-lucide="log-in" size="15"></i>
          </button>
        </div>

        <div class="side-foot">
          NovaStudio © 2026 <span>v2.4</span>
        </div>
      </div>
    </aside>

    <!-- ZONE PRINCIPALE -->
    <div class="main-area">
      <!-- BARRE SUPÉRIEURE (TOPBAR) -->
      <header class="topbar">
        <div class="breadcrumbs">
          <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn">
            <i data-lucide="menu"></i>
          </button>
          <span>Plateforme</span>
          <span class="crumb-slash">/</span>
          <b id="crumbTitle">Explorer</b>
        </div>

        <div class="topbar-actions">
          <button class="icon-btn" id="triggerNoticeBtn" title="Notifications">
            <i data-lucide="bell" size="18"></i>
            <span class="notification-dot"></span>
          </button>
          <button class="top-avatar" onclick="switchPage('page-account')">AL</button>
        </div>
      </header>

      <!-- ========================================== -->
      <!-- PAGE 1 : EXPLORER (FEED)                   -->
      <!-- ========================================== -->
      <main class="page-content" id="page-feed">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          COMMUNAUTÉ & INSPIRATION
        </div>

        <div class="welcome-row">
          <div>
            <h1>Découvrez les créations<br />de la <span>communauté</span></h1>
            <p class="subtitle">Explorez les derniers concepts visuels, interfaces et expérimentations publiés aujourd'hui.</p>
          </div>
          <div class="welcome-orb">
            <div class="orb-inner">
              <i data-lucide="layers" size="30"></i>
            </div>
          </div>
        </div>

        <div class="feed-toolbar">
          <div class="feed-tabs">
            <button class="feed-tab selected">Tendances<span></span></button>
            <button class="feed-tab">Récents<span></span></button>
            <button class="feed-tab">Abonnements<span></span></button>
          </div>

          <div class="search-box">
            <i data-lucide="search" size="14"></i>
            <input type="text" placeholder="Rechercher un projet..." />
            <kbd>⌘K</kbd>
          </div>
        </div>

        <div class="feed-grid">
          <!-- Carte 1 -->
          <article class="post-card">
            <div class="post-image-wrap">
              <img class="post-image" src="https://unsplash.com" alt="Abstraction 3D" />
              <div class="image-overlay"></div>
              <span class="post-tag">ART 3D</span>
              <button class="bookmark-btn"><i data-lucide="bookmark" size="14"></i></button>
              <div class="post-image-title">Ondes Chromatique IV</div>
            </div>
            <div class="post-details">
              <div class="post-creator">
                <div class="avatar avatar-violet">CM</div>
                <b>Camille Moreau</b>
                <button class="follow-btn">Suivre</button>
              </div>
              <p>Exploration de textures iridescentes et d'éclairage volumétrique sous Blender Cycles.</p>
              <div class="post-actions">
                <button><i data-lucide="heart" size="14"></i> 142</button>
                <button><i data-lucide="message-square" size="14"></i> 18</button>
                <button><i data-lucide="share-2" size="14"></i> Partager</button>
              </div>
            </div>
          </article>

          <!-- Carte 2 -->
          <article class="post-card">
            <div class="post-image-wrap">
              <img class="post-image" src="https://unsplash.com" alt="Design UI" />
              <div class="image-overlay"></div>
              <span class="post-tag">DESIGN SYSTÈME</span>
              <button class="bookmark-btn"><i data-lucide="bookmark" size="14"></i></button>
              <div class="post-image-title">Architecture Néon</div>
            </div>
            <div class="post-details">
              <div class="post-creator">
                <div class="avatar avatar-blue">TR</div>
                <b>Thomas Roy</b>
                <button class="follow-btn">Suivre</button>
              </div>
              <p>Système de composants sombres à fort contraste pensé pour les outils créatifs.</p>
              <div class="post-actions">
                <button><i data-lucide="heart" size="14"></i> 89</button>
                <button><i data-lucide="message-square" size="14"></i> 9</button>
                <button><i data-lucide="share-2" size="14"></i> Partager</button>
              </div>
            </div>
          </article>
        </div>

        <div class="feed-demo-note">
          <i data-lucide="info" size="14"></i>
          <span>Vous avez atteint la fin des publications recommandées pour aujourd'hui.</span>
        </div>
      </main>

      <!-- ========================================== -->
      <!-- PAGE 2 : CRÉER & PROJETS                   -->
      <!-- ========================================== -->
      <main class="page-content create-page" id="page-create" style="display: none;">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          ATELIER PERSONNEL
        </div>
        <h1>Vos <span>projets</span> et espaces</h1>

        <div class="create-hero">
          <div class="create-hero-copy">
            <span class="create-kicker">NOUVEAU CANEVAS</span>
            <h2>Donnez vie à votre prochaine idée</h2>
            <p>Créez un espace privé ou collaboratif pour centraliser vos maquettes, notes et ressources.</p>
            <a href="#newProjectForm" class="primary-btn">
              <i data-lucide="plus" size="16"></i>
              Nouveau projet
            </a>
          </div>
          <div class="create-art">
            <div class="art-card art-card-one">
              <i data-lucide="figma" size="22"></i>
              <span>UI Kit<br />v3.0</span>
            </div>
            <div class="art-card art-card-two">
              <i data-lucide="cpu" size="22"></i>
              <span>Shaders<br />GLSL</span>
            </div>
            <div class="art-circle"></div>
          </div>
        </div>

        <div class="create-section-head">
          <div>
            <h2>Projets actifs</h2>
            <p>Gérez vos espaces de travail en cours.</p>
          </div>
          <span class="count-pill">2 projets</span>
        </div>

        <div class="projects-grid">
          <div class="project-tile">
            <div class="project-icon"><i data-lucide="layout" size="18"></i></div>
            <span class="project-private">PRIVÉ</span>
            <h3>Refonte Application Mobile</h3>
            <p>Maquettes haute fidélité et prototypes interactifs pour le client FinTech.</p>
            <small>Modifié il y a 2 heures</small>
          </div>

          <div class="project-tile">
            <div class="project-icon"><i data-lucide="box" size="18"></i></div>
            <span class="project-private">PRIVÉ</span>
            <h3>Identité Visuelle 2026</h3>
            <p>Charte graphique, typographies et déclinaisons réseaux sociaux.</p>
            <small>Modifié hier</small>
          </div>
        </div>

        <div class="new-project-panel" id="newProjectForm">
          <div class="panel-heading">
            <div class="project-icon"><i data-lucide="folder-plus" size="18"></i></div>
            <div>
              <h3>Créer un nouveau projet</h3>
              <p>Configurez les informations de base de votre espace.</p>
            </div>
