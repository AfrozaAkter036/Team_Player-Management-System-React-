import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Team } from '../interfaces/Team';
import { TeamService } from '../services/TeamService';

const Teams: React.FC = () => {
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedTeamId, setExpandedTeamId] = useState<number | null>(null);

    useEffect(() => { fetchTeams(); }, []);

    const fetchTeams = async () => {
        try {
            const data = await TeamService.getTeams();
            setTeams(data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const toggleExpand = (id: number) => {
        setExpandedTeamId(expandedTeamId === id ? null : id);
    };

    if (loading) return <div className="vh-100 d-flex align-items-center justify-content-center" style={{ color: '#059669' }}>Refreshing Registry...</div>;

    return (
        <div className="min-vh-100 py-5 px-4" style={{ backgroundColor: '#f0fdf4' }}>
            <div className="container-xl">
             
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill mb-2">Team Analytics</span>
                        <h1 className="fw-bold text-dark m-0" style={{ letterSpacing: '-1px' }}>Organization Roster</h1>
                    </div>
                    <Link to="/teams/create" className="btn btn-success px-4 py-2 rounded-3 fw-bold shadow-sm" style={{ backgroundColor: '#059669', border: 'none' }}>
                        + Add New Squad
                    </Link>
                </div>

                <div className="bg-white rounded-4 shadow-sm overflow-hidden border border-success-subtle">
                   
                    <div className="d-none d-md-grid grid-header p-4 border-bottom bg-light text-muted fw-bold small text-uppercase tracking-wider"
                        style={{ gridTemplateColumns: '3fr 2fr 2fr 1.5fr 1fr' }}>
                        <div>Team Identity</div>
                        <div>Total Budget</div>
                        <div>Foundation</div>
                        <div>Status</div>
                        <div className="text-end">Actions</div>
                    </div>

                    {teams.map(team => (
                        <div key={team.id} className="border-bottom transition-all">
                         
                            <div className="team-row p-4 d-flex flex-column d-md-grid align-items-center"
                                style={{ gridTemplateColumns: '3fr 2fr 2fr 1.5fr 1fr', cursor: 'pointer' }}
                                onClick={() => toggleExpand(team.id)}>

                                <div className="d-flex align-items-center gap-3">
                                    <div className="rounded-3 bg-success-subtle d-flex align-items-center justify-content-center overflow-hidden"
                                        style={{ width: '48px', height: '48px', flexShrink: 0 }}>
                                        {team.logoUrl ? <img src={team.logoUrl} className="w-100 h-100 object-fit-cover" alt="logo" /> : <i className="bi bi-shield-check text-success fs-4"></i>}
                                    </div>
                                    <div>
                                        <h6 className="fw-bold m-0 text-dark">{team.teamName}</h6>
                                        <small className="text-success fw-medium">
                                            <i className="bi bi-people-fill me-1"></i> {team.players.length} Players
                                            <i className={`bi bi-chevron-${expandedTeamId === team.id ? 'up' : 'down'} ms-2`}></i>
                                        </small>
                                    </div>
                                </div>

                                <div className="text-dark fw-bold">${team.teamBudget.toLocaleString()}</div>

                                <div className="text-muted small">
                                    Est. {new Date(team.foundedYear).getFullYear()}
                                </div>

                                <div>
                                    <span className={`badge rounded-pill px-3 py-2 ${team.isActive ? 'bg-success text-white' : 'bg-light text-muted border'}`} style={{ fontSize: '10px' }}>
                                        {team.isActive ? 'ACTIVE' : 'INACTIVE'}
                                    </span>
                                </div>

                                <div className="text-end d-flex gap-2 justify-content-end" onClick={(e) => e.stopPropagation()}>
                                    <Link to={`/teams/edit/${team.id}`} className="btn btn-sm btn-light border-0 rounded-2 text-success hover-green">
                                        <i className="bi bi-pencil-square"></i>
                                    </Link>
                                    <button className="btn btn-sm btn-light border-0 rounded-2 text-danger hover-red"
                                        onClick={() => TeamService.deleteTeam(team.id).then(fetchTeams)}>
                                        <i className="bi bi-trash3"></i>
                                    </button>
                                </div>
                            </div>

                            {expandedTeamId === team.id && (
                                <div className="bg-light p-4 animate__animated animate__fadeIn" style={{ borderTop: '1px dashed #d1fae5' }}>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h6 className="fw-bold text-success mb-0">Player Roster Details</h6>
                                        <span className="small text-muted">Avg. Salary: ${(team.players.reduce((acc, p) => acc + p.salary, 0) / (team.players.length || 1)).toLocaleString()}</span>
                                    </div>

                                    {team.players.length > 0 ? (
                                        <div className="table-responsive rounded-3 border bg-white shadow-xs">
                                            <table className="table table-hover m-0">
                                                <thead className="table-light">
                                                    <tr className="small text-uppercase text-muted">
                                                        <th className="px-4 py-2">Athlete Name</th>
                                                        <th className="py-2 text-center">Position</th>
                                                        <th className="px-4 py-2 text-end">Annual Salary</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {team.players.map((player, idx) => (
                                                        <tr key={idx} className="small align-middle">
                                                            <td className="px-4 py-2 fw-medium text-dark">{player.playerName}</td>
                                                            <td className="py-2 text-center">
                                                                <span className="badge bg-light text-success border border-success-subtle">{player.position}</span>
                                                            </td>
                                                            <td className="px-4 py-2 text-end text-muted fw-bold">${player.salary.toLocaleString()}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="text-center py-4 bg-white rounded-3 border">
                                            <i className="bi bi-people text-muted fs-3 d-block mb-2"></i>
                                            <p className="text-muted small m-0">No players assigned to this team yet.</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .team-row:hover { background-color: #f9fefb; }
                .hover-green:hover { background-color: #059669 !important; color: white !important; }
                .hover-red:hover { background-color: #dc2626 !important; color: white !important; }
                .grid-header { font-size: 0.7rem; }
                .shadow-xs { box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
                .animate__fadeIn { animation: fadeIn 0.3s; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default Teams;