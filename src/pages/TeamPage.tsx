import React, { useState, useRef, useEffect } from 'react';
import { UserPlus, MessageSquare, ArrowLeft, Send, X, Users, Circle, Plus } from 'lucide-react';
import './Pages.css';
import './TeamPage.css';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isMe: boolean;
  time: string;
}

interface Room {
  id: string;
  name: string;
  members: number;
  status: string;
  messages: ChatMessage[];
}

const initialRooms: Room[] = [
  {
    id: 'physics',
    name: 'Physics Exam Prep',
    members: 3,
    status: 'Next Session: Today 6 PM',
    messages: [
      { id: '1', sender: 'Sarah', text: 'Hey everyone! Ready for tomorrow\'s exam?', isMe: false, time: '5:30 PM' },
      { id: '2', sender: 'David', text: 'Yes! I brought some practice problems.', isMe: false, time: '5:31 PM' },
      { id: '3', sender: 'Sarah', text: 'Can we start with chapter 4 on thermodynamics?', isMe: false, time: '5:32 PM' },
    ]
  },
  {
    id: 'ai',
    name: 'AI Project Sprint',
    members: 2,
    status: 'Coding & brainstorming',
    messages: [
      { id: '1', sender: 'Marcus', text: 'I pushed the new model training script.', isMe: false, time: '4:00 PM' },
      { id: '2', sender: 'Marcus', text: 'Let me know if you run into issues!', isMe: false, time: '4:01 PM' },
    ]
  }
];

const chatRooms = [
  { id: 'general', name: 'General Study', unread: 5 },
  { id: 'resources', name: 'Resources Share', unread: 0 },
];

const TeamPage: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSent, setInviteSent] = useState(false);
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomStatus, setNewRoomStatus] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    const newRoom: Room = {
      id: newRoomName.toLowerCase().replace(/\s+/g, '-'),
      name: newRoomName,
      members: 1,
      status: newRoomStatus.trim() || 'Active study session',
      messages: []
    };
    setRooms([...rooms, newRoom]);
    setNewRoomName('');
    setNewRoomStatus('');
    setIsCreateRoomOpen(false);
  };

  const activeRoom = rooms.find(r => r.id === activeRoomId) || null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeRoom?.messages]);

  const handleSend = () => {
    if (!inputText.trim() || !activeRoomId) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'Me',
      text: inputText,
      isMe: true,
      time
    };
    setRooms(rooms.map(r =>
      r.id === activeRoomId ? { ...r, messages: [...r.messages, newMsg] } : r
    ));
    setInputText('');
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviteSent(true);
    setTimeout(() => {
      setInviteSent(false);
      setInviteEmail('');
      setIsInviteOpen(false);
    }, 2000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>
          {activeRoom ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button className="back-btn" onClick={() => setActiveRoomId(null)}>
                <ArrowLeft size={20} />
              </button>
              {activeRoom.name}
            </span>
          ) : 'Team Collaboration'}
        </h1>
        <div className="page-actions">
          {!activeRoom && (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-primary" onClick={() => setIsInviteOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UserPlus size={16} /> Invite Member
              </button>
              <button className="btn-primary" onClick={() => setIsCreateRoomOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--primary-dark)' }}>
                <Plus size={16} /> Ajouter Room
              </button>
            </div>
          )}
          {activeRoom && (
            <div className="room-member-count">
              <Users size={16} />
              <span>{activeRoom.members} online</span>
            </div>
          )}
        </div>
      </div>

      {activeRoom ? (
        /* ── CHAT VIEW ── */
        <div className="team-chat-view">
          <div className="team-messages">
            {activeRoom.messages.map(msg => (
              <div key={msg.id} className={`team-msg ${msg.isMe ? 'me' : 'them'}`}>
                {!msg.isMe && <div className="msg-avatar">{msg.sender[0]}</div>}
                <div className="msg-bubble-wrap">
                  {!msg.isMe && <span className="msg-sender">{msg.sender}</span>}
                  <div className="msg-bubble">{msg.text}</div>
                  <span className="msg-time">{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="team-input-bar">
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type a message…"
            />
            <button onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        /* ── ROOMS LIST VIEW ── */
        <div className="team-layout">
          <div className="team-groups">
            <h3 className="section-label">Active Study Groups</h3>
            {rooms.map(room => (
              <div key={room.id} className="group-card">
                <div className="group-info">
                  <div className="group-dot"><Circle size={10} fill="#4caf50" color="#4caf50" /></div>
                  <div>
                    <h4>{room.name}</h4>
                    <p>{room.members} Members Active · {room.status}</p>
                  </div>
                </div>
                <button className="btn-primary" onClick={() => setActiveRoomId(room.id)} style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                  Join Room
                </button>
              </div>
            ))}
          </div>

          <div className="team-sidebar">
            <h3 className="section-label">Chat Rooms</h3>
            {chatRooms.map(cr => (
              <div key={cr.id} className="chat-room-item" onClick={() => {
                // Add generic room if not present
                if (!rooms.find(r => r.id === cr.id)) {
                  setRooms([...rooms, { id: cr.id, name: cr.name, members: 1, status: 'General chat', messages: [] }]);
                }
                setActiveRoomId(cr.id);
              }}>
                <span><MessageSquare size={16} /> {cr.name}</span>
                {cr.unread > 0 && <span className="unread-badge">{cr.unread}</span>}
              </div>
            ))}

            <h3 className="section-label" style={{ marginTop: '20px' }}>Members</h3>
            {['Sarah K.', 'David M.', 'Marcus J.'].map(name => (
              <div key={name} className="member-item">
                <div className="member-avatar">{name[0]}</div>
                <span>{name}</span>
                <Circle size={10} fill="#4caf50" color="#4caf50" style={{ marginLeft: 'auto' }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {isInviteOpen && (
        <div className="modal-overlay" onClick={() => setIsInviteOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Invite a Member</h2>
              <button className="close-btn" onClick={() => setIsInviteOpen(false)}><X size={20} /></button>
            </div>
            {inviteSent ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--primary-color)', fontWeight: 600 }}>
                ✅ Invite sent to {inviteEmail}!
              </div>
            ) : (
              <form onSubmit={handleInvite} className="modal-form">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    required
                    type="email"
                    value={inviteEmail}
                    onChange={e => setInviteEmail(e.target.value)}
                    placeholder="friend@example.com"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
                  Send Invite
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Create Room Modal */}
      {isCreateRoomOpen && (
        <div className="modal-overlay" onClick={() => setIsCreateRoomOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Ajouter Room</h2>
              <button className="close-btn" onClick={() => setIsCreateRoomOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateRoom} className="modal-form">
              <div className="form-group">
                <label>Room Name</label>
                <input
                  required
                  type="text"
                  value={newRoomName}
                  onChange={e => setNewRoomName(e.target.value)}
                  placeholder="e.g. Mathematics Prep"
                />
              </div>
              <div className="form-group">
                <label>Status / Activity</label>
                <input
                  type="text"
                  value={newRoomStatus}
                  onChange={e => setNewRoomStatus(e.target.value)}
                  placeholder="e.g. Solving assignments"
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
                Create Room
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamPage;
