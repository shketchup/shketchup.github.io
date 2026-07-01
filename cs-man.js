let STEAMID = "76561199246989700";
let URL = "https://api-public.cs-prod.leetify.com/v3/profile?steam64_id=";

let quickStatsTable = document.getElementById("quickStats");
let detailedStatsTable = document.getElementById("detailedStats");
let mapRanksTable = document.getElementById("mapRanks");

async function getStats(url) {
	let object = await fetch(url);
	let text = await object.text();
	let stats = JSON.parse(text);

	let quickStatsTableTemplate = {
		"leetify" : stats.ranks.leetify,
		"premier" : stats.ranks.premier,
		"wingman" : stats.ranks.wingman,
		"winrate" : stats.winrate,
		"aim": stats.rating.aim,
    	"positioning": stats.rating.positioning,
    	"utility": stats.rating.utility,
    	"clutch": stats.rating.clutch,
    	"opening": stats.rating.opening,
    	"ct_leetify": stats.rating.ct_leetify,
    	"t_leetify": stats.rating.t_leetify,
	}

	for (let name in quickStatsTableTemplate) {
		let newRow = document.createElement("tr");
		let nameData = document.createElement("td");
		nameData.innerHTML = name;
		newRow.appendChild(nameData);
		let valueData = document.createElement("td");
		valueData.innerHTML = quickStatsTableTemplate[name];
		newRow.appendChild(valueData);
		quickStatsTable.appendChild(newRow);
	}

	let detailedStatsTableTemplate = {
		"accuracy_enemy_spotted": stats.stats.accuracy_enemy_spotted,
    	"accuracy_head": stats.stats.accuracy_head,
    	"counter_strafing_good_shots_ratio": stats.stats.counter_strafing_good_shots_ratio,
    	"ct_opening_aggression_success_rate": stats.stats.ct_opening_aggression_success_rate,
    	"ct_opening_duel_success_percentage": stats.stats.ct_opening_duel_success_percentage,
    	"flashbang_hit_foe_avg_duration": stats.stats.flashbang_hit_foe_avg_duration,
    	"flashbang_hit_foe_per_flashbang": stats.stats.flashbang_hit_foe_per_flashbang,
    	"flashbang_hit_friend_per_flashbang": stats.stats.flashbang_hit_friend_per_flashbang,
    	"flashbang_leading_to_kill": stats.stats.flashbang_leading_to_kill,
    	"flashbang_thrown": stats.stats.flashbang_thrown,
    	"he_foes_damage_avg": stats.stats.he_foes_damage_avg,
    	"he_friends_damage_avg": stats.stats.he_friends_damage_avg,
    	"preaim": stats.stats.preaim,
    	"reaction_time_ms": stats.stats.reaction_time_ms,
    	"spray_accuracy": stats.stats.spray_accuracy,
    	"t_opening_aggression_success_rate": stats.stats.t_opening_aggression_success_rate,
    	"t_opening_duel_success_percentage": stats.stats.t_opening_duel_success_percentage,
    	"traded_deaths_success_percentage": stats.stats.traded_deaths_success_percentage,
    	"trade_kill_opportunities_per_round": stats.stats.trade_kill_opportunities_per_round,
    	"trade_kills_success_percentage": stats.stats.trade_kills_success_percentage,
    	"utility_on_death_avg": stats.stats.utility_on_death_avg,
	}

	for (let name in detailedStatsTableTemplate) {
		let newRow = document.createElement("tr");
		let nameData = document.createElement("td");
		nameData.innerHTML = name;
		newRow.appendChild(nameData);
		let valueData = document.createElement("td");
		valueData.innerHTML = detailedStatsTableTemplate[name];
		newRow.appendChild(valueData);
		detailedStatsTable.appendChild(newRow);
	}

	console.log(stats.ranks.competitive);

	for (i = 0; i < stats.ranks.competitive.length; i++) {
		let newRow = document.createElement("tr");
		let nameData = document.createElement("td");
		nameData.innerHTML = stats.ranks.competitive[i].map_name;
		newRow.appendChild(nameData);
		let valueData = document.createElement("td");
		valueData.innerHTML = stats.ranks.competitive[i].rank;
		newRow.appendChild(valueData);
		mapRanksTable.appendChild(newRow);
	}
}

getStats(URL + STEAMID);