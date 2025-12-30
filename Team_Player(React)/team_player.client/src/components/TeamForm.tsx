/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Team } from '../interfaces/Team';
import { TeamService } from '../services/TeamService';

const TeamForm: React.FC = () => {
    const { id } = useParams<{ id?: string }>();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [team, setTeam] = useState<Team>({
        id: 0,
        teamName: '',
        foundedYear: new Date(),
        isActive: true,
        teamBudget: 0,
        logoUrl: '',
        players: [],
    });

    const [logoPreview, setLogoPreview] = useState<string>('');
    const [loading, setLoading] = useState(isEdit);

    useEffect(() => {
        if (isEdit && id) fetchTeam(parseInt(id));
    }, [id, isEdit]);

    const fetchTeam = async (teamId: number) => {
        try {
            const data = await TeamService.getTeam(teamId);
            setTeam({ ...data, foundedYear: new Date(data.foundedYear) });
            if (data.logoUrl) setLogoPreview(data.logoUrl);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base = reader.result as string;
                setTeam(prev => ({ ...prev, logoUrl: base }));
                setLogoPreview(base);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleTeamChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type, checked } = e.target as any;
        if (name === 'foundedYear') {
            const year = parseInt(value) || new Date().getFullYear();
            setTeam(prev => ({ ...prev, foundedYear: new Date(year, 0, 1) }));
        } else {
            setTeam(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : name === 'teamBudget' ? parseFloat(value) || 0 : value
            }));
        }
    };

    const handlePlayerChange = (index: number, field: string, value: any) => {
        const updated = [...team.players];
        (updated[index] as any)[field] = value;
        setTeam({ ...team, players: updated });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEdit) await TeamService.updateTeam(parseInt(id!), team);
            else await TeamService.createTeam(team);
            navigate('/teams');
        } catch (err) { console.error(err); }
    };

    if (loading) return <div className="vh-100 d-flex align-items-center justify-content-center text-success fw-bold">Connecting...</div>;

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5" style={{ backgroundColor: '#f0fdf4' }}>
            <div className="container" style={{ maxWidth: '900px' }}>

                <div className="d-flex justify-content-between align-items-center mb-4 px-2">
                    <div>
                        <h2 className="fw-bold text-dark m-0" style={{ letterSpacing: '-1px' }}>
                            {isEdit ? 'Edit Team Details' : 'Register New Squad'}
                        </h2>
                        <p className="text-success small fw-medium m-0">Organization Management Profile</p>
                    </div>
                    <Link to="/teams" className="btn btn-light text-success fw-bold border-success-subtle rounded-3 px-4 shadow-sm">
                        <i className="bi bi-arrow-left me-2"></i>Back to List
                    </Link>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="bg-white rounded-4 shadow-sm overflow-hidden border border-success-subtle">

                        <div className="p-4 border-bottom bg-light bg-opacity-50">
                            <h6 className="text-uppercase small fw-bold text-muted tracking-wider mb-4">1. Team Identity & Branding</h6>
                            <div className="row align-items-center g-4">
                                <div className="col-auto">
                                    <div className="position-relative" style={{ cursor: 'pointer' }} onClick={() => document.getElementById('fileInput')?.click()}>
                                        <div className="rounded-3 border-2 border-dashed border-success bg-white d-flex align-items-center justify-content-center overflow-hidden shadow-xs"
                                            style={{ width: '100px', height: '100px' }}>
                                            {logoPreview ? <img src={logoPreview} className="w-100 h-100 object-fit-cover" alt="Logo" /> : <i className="bi bi-cloud-arrow-up text-success fs-2"></i>}
                                        </div>
                                    </div>
                                    <input id="fileInput" type="file" hidden onChange={handleLogoUpload} />
                                </div>
                                <div className="col">
                                    <label className="small fw-bold text-success mb-1">Team Name</label>
                                    <input type="text" name="teamName" className="form-control border-success-subtle bg-white p-3 rounded-3"
                                        placeholder="Enter squad name..." value={team.teamName} onChange={handleTeamChange} required />
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-bottom">
                            <h6 className="text-uppercase small fw-bold text-muted tracking-wider mb-4">2. Operations & Foundation</h6>
                            <div className="row g-4">
                                <div className="col-md-4">
                                    <label className="small fw-bold text-success mb-1">Foundation Year</label>
                                    <input type="number" name="foundedYear" className="form-control border-success-subtle p-3 rounded-3"
                                        placeholder="e.g. 2024" value={new Date(team.foundedYear).getFullYear()} onChange={handleTeamChange} required />
                                </div>
                                <div className="col-md-4">
                                    <label className="small fw-bold text-success mb-1">Fiscal Budget ($)</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-success-subtle border-success-subtle text-success fw-bold">$</span>
                                        <input type="number" name="teamBudget" className="form-control border-success-subtle p-3"
                                            value={team.teamBudget} onChange={handleTeamChange} />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <label className="small fw-bold text-success mb-1">Activity Status</label>
                                    <div className="form-control border-success-subtle p-3 d-flex justify-content-between align-items-center rounded-3">
                                        <span className="small text-muted fw-bold">{team.isActive ? 'ACTIVE' : 'INACTIVE'}</span>
                                        <div className="form-check form-switch m-0">
                                            <input className="form-check-input" type="checkbox" name="isActive" checked={team.isActive} onChange={handleTeamChange} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-light bg-opacity-25">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h6 className="text-uppercase small fw-bold text-muted tracking-wider m-0">3. Personnel Roster</h6>
                                <button type="button" className="btn btn-sm btn-success rounded-pill px-3 fw-bold shadow-sm"
                                    onClick={() => setTeam({ ...team, players: [...team.players, { id: 0, playerName: '', position: '', salary: 0, teamId: team.id }] })}>
                                    + Add New Player
                                </button>
                            </div>

                            {team.players.length > 0 ? (
                                <div className="bg-white rounded-3 border border-success-subtle overflow-hidden shadow-xs">
                                    <div className="d-none d-md-grid grid-header p-3 border-bottom bg-light text-muted fw-bold small text-uppercase"
                                        style={{ gridTemplateColumns: '2fr 1.5fr 1fr 50px' }}>
                                        <div>Full Name</div>
                                        <div>Position / Role</div>
                                        <div>Salary ($)</div>
                                        <div></div>
                                    </div>
                                    {team.players.map((p, idx) => (
                                        <div key={idx} className="p-2 border-bottom d-flex flex-column d-md-grid align-items-center"
                                            style={{ gridTemplateColumns: '2fr 1.5fr 1fr 50px' }}>
                                            <div className="px-2 mb-2 mb-md-0"><input type="text" className="form-control form-control-sm border-0 bg-light rounded-2" placeholder="Name" value={p.playerName} onChange={(e) => handlePlayerChange(idx, 'playerName', e.target.value)} required /></div>
                                            <div className="px-2 mb-2 mb-md-0"><input type="text" className="form-control form-control-sm border-0 bg-light rounded-2" placeholder="Position" value={p.position} onChange={(e) => handlePlayerChange(idx, 'position', e.target.value)} required /></div>
                                            <div className="px-2 mb-2 mb-md-0"><input type="number" className="form-control form-control-sm border-0 bg-light rounded-2" placeholder="Salary" value={p.salary} onChange={(e) => handlePlayerChange(idx, 'salary', parseFloat(e.target.value) || 0)} required /></div>
                                            <div className="text-end"><button type="button" className="btn btn-link text-danger p-0" onClick={() => setTeam({ ...team, players: team.players.filter((_, i) => i !== idx) })}><i className="bi bi-trash-fill"></i></button></div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-4 border border-dashed border-success-subtle rounded-3 bg-white">
                                    <p className="text-muted small m-0 italic">No players added to the roster yet.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-4 bg-white text-center border-top">
                            <button type="submit" className="btn btn-success btn-lg px-5 py-3 rounded-pill fw-bold shadow" style={{ backgroundColor: '#059669', minWidth: '250px' }}>
                                {isEdit ? 'SAVE UPDATES' : 'CONFIRM REGISTRATION'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <style>{`
                .form-control:focus { box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1); border-color: #10b981; }
                .grid-header { font-size: 0.65rem; letter-spacing: 0.05em; }
                .shadow-xs { box-shadow: 0 1px 2px rgba(0,0,0,0.03); }
                .form-switch .form-check-input:checked { background-color: #10b981; border-color: #10b981; }
            `}</style>
        </div>
    );
};

export default TeamForm;



