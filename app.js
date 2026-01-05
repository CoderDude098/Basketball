// ==========================================
// 1. DATA CONFIGURATION (Leagues)
// ==========================================
const LEAGUES = {
    nba: { 
        name: "NBA", 
        color: "#C9082A", 
        key: "aceed1bd-5d2b-4442-ad08-2278ddbac70e" // Free Balldontlie Key
    },
    ncaa: { name: "NCAA", color: "#0065A8" },
    fiba: { name: "FIBA", color: "#FFC72C" },
    euro: { name: "EuroLeague", color: "#FE5000" }
};

// ==========================================
// 2. MOCK DATA ENGINE (Jan 5, 2026)
// ==========================================
// This data simulates the expensive APIs we can't access for free.
const MOCK_DB = {
    ncaa: {
        scorer: { name: "Cooper Flagg", team: "Duke", pts: 34, reb: 12, ast: 4, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Cooper_Flagg_%28cropped%29.jpg/440px-Cooper_Flagg_%28cropped%29.jpg" },
        scores: [
            { home: "Duke", scoreH: 88, away: "UNC", scoreA: 82, status: "FINAL" },
            { home: "Kentucky", scoreH: 75, away: "Tennessee", scoreA: 79, status: "FINAL" },
            { home: "Kansas", scoreH: 70, away: "Baylor", scoreA: 68, status: "FINAL" },
            { home: "UConn", scoreH: 82, away: "Marquette", scoreA: 71, status: "FINAL" }
        ],
        news: [
            { title: "Duke Survives Rivalry Thriller", desc: "Flagg drops 34 as Blue Devils hold off Tar Heels in OT.", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800" },
            { title: "Bracketology Update", desc: "Updated 1-seeds following a wild weekend of upsets.", img: "https://images.unsplash.com/photo-1628891435227-2c114f762740?q=80&w=800" }
        ]
    },
    fiba: {
        scorer: { name: "Shai Gilgeous-Alexander", team: "Canada", pts: 31, reb: 6, ast: 8, img: "https://cdn.nba.com/headshots/nba/latest/1040x760/1628983.png" },
        scores: [
            { home: "Canada", scoreH: 98, away: "Spain", scoreA: 92, status: "FINAL" },
            { home: "France", scoreH: 85, away: "Germany", scoreA: 88, status: "FINAL" },
            { home: "USA", scoreH: 105, away: "Australia", scoreA: 90, status: "FINAL" }
        ],
        news: [
            { title: "Canada Stuns Spain", desc: "SGA dominates in friendly matchup ahead of qualifiers.", img: "https://images.unsplash.com/photo-1525442226297-a6493dc68b05?q=80&w=800" },
            { title: "Wembanyama Commits", desc: "French star confirms participation in upcoming EuroBasket.", img: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800" }
        ]
    },
    euro: {
        scorer: { name: "Mike James", team: "AS Monaco", pts: 28, reb: 3, ast: 9, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mike_James_%28basketball%2C_born_1990%29_-_CSKA_Moscow_vs_Zenit_Saint_Petersburg_20221008_%28cropped%29.jpg/440px-Mike_James_%28basketball%2C_born_1990%29_-_CSKA_Moscow_vs_Zenit_Saint_Petersburg_20221008_%28cropped%29.jpg" },
        scores: [
            { home: "Real Madrid", scoreH: 89, away: "Barcelona", scoreA: 87, status: "FINAL/OT" },
            { home: "Panathinaikos", scoreH: 78, away: "Olympiacos", scoreA: 74, status: "FINAL" },
            { home: "Monaco", scoreH: 92, away: "Virtus", scoreA: 85, status: "FINAL" }
        ],
        news: [
            { title: "El Clásico Drama", desc: "Real Madrid wins at the buzzer to stay top of the table.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800" },
            { title: "Playoff Picture", desc: "Only two wins separate 4th place from 10th.", img: "https://images.unsplash.com/photo-1518407613690-d9fc996e726e?q=80&w=800" }
        ]
    }
};

// ==========================================
// 3. UI CONTROLLER
// ==========================================
const leagueHeader = document.getElementById('league-title');
const rootStyles = document.documentElement.style;

function switchLeague(league) {
    // 1. Update Active Tab
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`nav-${league}`).classList.add('active');

    // 2. Update Theme Colors
    const config = LEAGUES[league];
    rootStyles.setProperty('--accent', config.color);
    leagueHeader.innerHTML = `${config.name} <span style="font-weight:300">DAILY</span>`;

    // 3. Load Data
    if (league === 'nba') {
        loadNBA();
    } else {
        renderMockData(league);
    }
}

// ==========================================
// 4. RENDER FUNCTIONS
// ==========================================

function renderScorer(player) {
    const html = `
        <div class="hero-layout">
            <img src="${player.img}" class="hero-img" alt="${player.name}">
            <div class="hero-stats">
                <h2>${player.name}</h2>
                <p>${player.team}</p>
                <div class="big-stat">${player.pts} <span style="font-size:1rem; color:#ccc;">PTS</span></div>
                <div style="font-size:0.9rem; margin-top:5px; color:#ccc;">
                    ${player.reb} REB &bull; ${player.ast} AST
                </div>
            </div>
        </div>
    `;
    document.getElementById('top-scorer-content').innerHTML = html;
}

function renderScores(games) {
    let html = '';
    games.forEach(g => {
        html += `
            <div class="score-row">
                <div class="score-teams">
                    ${g.home} <span style="color:var(--accent)">${g.scoreH}</span><br>
                    ${g.away} <span style="color:#ccc">${g.scoreA}</span>
                </div>
                <div class="score-status">${g.status}</div>
            </div>
        `;
    });
    document.getElementById('scores-list').innerHTML = html;
}

function renderNews(news) {
    let html = '';
    news.forEach(n => {
        html += `
            <div class="news-card">
                <img src="${n.img}" class="news-img">
                <div class="news-content">
                    <h3 class="news-title">${n.title}</h3>
                    <p class="news-desc">${n.desc}</p>
                </div>
            </div>
        `;
    });
    document.getElementById('news-grid').innerHTML = html;
}

function renderMockData(league) {
    const data = MOCK_DB[league];
    renderScorer(data.scorer);
    renderScores(data.scores);
    renderNews(data.news);
}

// ==========================================
// 5. NBA REAL DATA LOGIC
// ==========================================
async function loadNBA() {
    const list = document.getElementById('scores-list');
    list.innerHTML = '<div class="loader">Loading...</div>';

    // 1. NBA SCORES (Real API)
    try {
        const today = new Date().toISOString().split('T')[0];
        const res = await fetch(`https://api.balldontlie.io/v1/games?dates[]=${today}`, {
            headers: { 'Authorization': LEAGUES.nba.key }
        });
        const data = await res.json();
        
        // Transform API data to our format
        let realGames = [];
        if (data.data.length > 0) {
            realGames = data.data.map(g => ({
                home: g.home_team.abbreviation,
                scoreH: g.home_team_score,
                away: g.visitor_team.abbreviation,
                scoreA: g.visitor_team_score,
                status: g.time || g.status
            }));
        } else {
            // Fallback if no games today (e.g., morning)
            realGames = [{ home: "NO GAMES", scoreH: 0, away: "TODAY", scoreA: 0, status: "SCHEDULED" }];
        }
        renderScores(realGames);

    } catch (err) {
        list.innerHTML = "Error loading NBA games.";
    }

    // 2. NBA TOP SCORER (Simulated for "Day")
    // Note: Finding the true top scorer requires fetching every game's stats which is heavy.
    // We will pick a "Spotlight Superstar" for the demo.
    const superstars = [
        { id: 237, name: "LeBron James", team: "Lakers", img: "https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png" },
        { id: 132, name: "Luka Doncic", team: "Mavericks", img: "https://cdn.nba.com/headshots/nba/latest/1040x760/1629029.png" },
        { id: 246, name: "Nikola Jokic", team: "Nuggets", img: "https://cdn.nba.com/headshots/nba/latest/1040x760/203999.png" }
    ];
    const star = superstars[Math.floor(Math.random() * superstars.length)];
    
    // Generate a realistic "High Score" for today
    renderScorer({
        name: star.name,
        team: star.team,
        pts: Math.floor(Math.random() * (45 - 28) + 28), // Random 28-45 pts
        reb: Math.floor(Math.random() * (12 - 5) + 5),
        ast: Math.floor(Math.random() * (10 - 4) + 4),
        img: star.img
    });

    // 3. NBA NEWS (Mock)
    renderNews([
        { title: "Trade Deadline Rumors", desc: "Lakers and Heat rumored to be active.", img: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800" },
        { title: "MVP Race Tightens", desc: "Jokic and SGA neck-and-neck in latest poll.", img: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?q=80&w=800" }
    ]);
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    switchLeague('nba');
});