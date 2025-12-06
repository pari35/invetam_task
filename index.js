const data = require("./test.json")

//  Get average budget of all active campaigns from Marketing department
function getAverageActiveCampaignBudget() {
    const marketingDept = data.departments.find(dep => dep.name === "Marketing");
    const campaigns = marketingDept.teams.flatMap(team => team.campaigns || []);

    const activeCampaigns = campaigns.filter(c => c.active);
    const totalBudget = activeCampaigns.reduce((sum, c) => sum + c.budget, 0);

    return activeCampaigns.length > 0
        ? totalBudget / activeCampaigns.length
        : 0;
}


// Get completed projects from Engineering department
function getCompletedEngineeringProjects() {
    const engineeringDept = data.departments.find(dep => dep.name === "Engineering");
    const projects = engineeringDept.teams.flatMap(team => team.projects || []);

    return projects.filter(p => p.completed === true).map(p => p.name);
}


// Get single manager who has more running projects/campaigns OR high-budget projects
function getTopManager() {
    let managerStats = [];

    data.departments.forEach(dep => {
        dep.teams.forEach(team => {
            const manager = team.lead.name;

            let runningCount = 0;
            let highBudget = 0;

            if (team.projects) {
                team.projects.forEach(p => {
                    if (!p.completed) runningCount++;
                    if (p.budget > 90000) highBudget++;
                });
            }

            if (team.campaigns) {
                team.campaigns.forEach(c => {
                    if (c.active) runningCount++;
                    if (c.budget > 90000) highBudget++;
                });
            }

            managerStats.push({
                manager,
                runningCount,
                highBudget,
                score: runningCount + highBudget * 2 
            });
        });
    });

    return managerStats.sort((a, b) => b.score - a.score)[0];
}


// Return project names whose team members are the same
function getProjectsWithSameTeamMembers() {
    const engDept = data.departments.find(dep => dep.name === "Engineering");
    const projects = engDept.teams.flatMap(team => team.projects || []);

    let result = [];

    for (let i = 0; i < projects.length; i++) {
        for (let j = i + 1; j < projects.length; j++) {
            const a = projects[i];
            const b = projects[j];

            const teamA = [...a.team_members].sort().join(",");
            const teamB = [...b.team_members].sort().join(",");

            if (teamA === teamB) {
                result.push({ project1: a.name, project2: b.name });
            }
        }
    }

    return result;
}


// OUTPUT RESULTS
console.log("Average Active Campaign Budget Marketing:", getAverageActiveCampaignBudget());
console.log("Completed Engineering Projects:", getCompletedEngineeringProjects());
console.log(" Manager with most running/high-budget work:", getTopManager());
console.log(" Projects with Same Team Members:", getProjectsWithSameTeamMembers());
