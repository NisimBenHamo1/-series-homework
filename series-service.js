import { title } from "node:process";

function getEpisodeTitle(show, seasonIndex, episodeIndex)
{
    return show.seasons[seasonIndex].episodes[episodeIndex].title;
}

function getLastSeasonNumber(show)
{
    if (show.seasons.length === 0)
        return 0;

    return show.seasons[show.seasons.length - 1].number;
}

function getNextSeasonYear(show)
{
    if (show.nextSeason)
        return show.nextSeason.year;
    
    return "No announcement";
}

function getById(series, id)
{
    return series.find(show => show.id === id);
}

function getSeasonsCount(series)
{
    return series.map(show => 
    ({
        title: show.title,
        seasons: show.seasons.length
    }));
}

function hasTopEpisode(show, minRating)
{
    return show.seasons.some(season =>
        season.episodes.some(episode =>
            episode.rating >= minRating
        )
    );
}

function getCreatorsFrom(series, country)
{
    return series.filter(show => show.creator.country === country).map(show => show.creator.name)
}

function sortByStartYear(series)
{
    const copy = [...series];

    return copy.sort((a, b) => a.startYear - b.startYear);
}



export 
{
    getEpisodeTitle, getLastSeasonNumber, getNextSeasonYear, getById, getSeasonsCount, hasTopEpisode, getCreatorsFrom, sortByStartYear
};