import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, GripVertical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockTables, mockGuests } from '../utils/mockData';
export function SeatingPlanner() {
  const [tables, setTables] = useState(mockTables);
  // Get all confirmed guests
  const confirmedGuests = mockGuests.filter((g) => g.status === 'confirmed');
  // Flatten guests and their plus ones for easier assignment
  const allAttendees = confirmedGuests.flatMap((guest) => {
    const attendees = [
    {
      id: guest.id,
      name: guest.name,
      isPlusOne: false,
      parentId: null
    }];

    guest.plusOnes.forEach((p, i) => {
      attendees.push({
        id: `${guest.id}-p${i}`,
        name: p.name || `Guest of ${guest.name}`,
        isPlusOne: true,
        parentId: guest.id
      });
    });
    return attendees;
  });
  // Find unassigned guests
  const assignedGuestIds = new Set(tables.flatMap((t) => t.guestIds));
  const unassignedGuests = allAttendees.filter(
    (a) => !assignedGuestIds.has(a.id)
  );
  // Basic drag and drop state (simplified for this demo)
  const [draggedGuest, setDraggedGuest] = useState<string | null>(null);
  const handleDragStart = (e: React.DragEvent, guestId: string) => {
    setDraggedGuest(guestId);
    e.dataTransfer.setData('text/plain', guestId);
  };
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };
  const handleDropToTable = (e: React.DragEvent, tableId: string) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('text/plain');
    if (!guestId) return;
    const targetTable = tables.find((t) => t.id === tableId);
    if (targetTable && targetTable.guestIds.length >= targetTable.capacity) {
      alert('Table is full!');
      return;
    }
    setTables((prev) =>
    prev.map((t) => {
      // Remove from old table if exists
      const newGuestIds = t.guestIds.filter((id) => id !== guestId);
      // Add to new table
      if (t.id === tableId) {
        newGuestIds.push(guestId);
      }
      return {
        ...t,
        guestIds: newGuestIds
      };
    })
    );
    setDraggedGuest(null);
  };
  const handleDropToUnassigned = (e: React.DragEvent) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('text/plain');
    if (!guestId) return;
    setTables((prev) =>
    prev.map((t) => ({
      ...t,
      guestIds: t.guestIds.filter((id) => id !== guestId)
    }))
    );
    setDraggedGuest(null);
  };
  return (
    <div className="min-h-screen pt-24 pb-12 bg-cream-light flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-champagne/20 px-6 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="p-2 hover:bg-cream-light rounded-full transition-colors text-charcoal">
              
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-xl font-serif text-charcoal">
                Seating Planner
              </h1>
              <p className="text-xs text-muted">
                {unassignedGuests.length} guests to assign
              </p>
            </div>
          </div>
          <button className="px-4 py-2 bg-champagne hover:bg-champagne-dark text-white rounded-lg transition-colors text-sm font-medium shadow-sm">
            Save Layout
          </button>
        </div>
      </div>

      <div className="flex-grow flex overflow-hidden max-w-7xl mx-auto w-full">
        {/* Sidebar: Unassigned Guests */}
        <div
          className="w-80 bg-white border-r border-champagne/20 flex flex-col h-[calc(100vh-8rem)]"
          onDragOver={handleDragOver}
          onDrop={handleDropToUnassigned}>
          
          <div className="p-4 border-b border-champagne/10 bg-cream-light/50">
            <h2 className="font-medium text-charcoal flex items-center gap-2">
              <Users size={16} className="text-champagne" /> Unassigned
            </h2>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-2">
            {unassignedGuests.map((guest) =>
            <div
              key={guest.id}
              draggable
              onDragStart={(e) => handleDragStart(e, guest.id)}
              className="p-3 bg-white border border-champagne/30 rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:border-champagne transition-colors flex items-center gap-3">
              
                <GripVertical size={16} className="text-champagne/50" />
                <div>
                  <p className="text-sm font-medium text-charcoal">
                    {guest.name}
                  </p>
                  {guest.isPlusOne &&
                <p className="text-xs text-muted">Plus One</p>
                }
                </div>
              </div>
            )}
            {unassignedGuests.length === 0 &&
            <div className="text-center p-8 text-muted text-sm border-2 border-dashed border-champagne/20 rounded-xl">
                All guests assigned!
              </div>
            }
          </div>
        </div>

        {/* Main Area: Tables */}
        <div className="flex-grow bg-cream-light p-8 overflow-y-auto h-[calc(100vh-8rem)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tables.map((table) =>
            <motion.div
              key={table.id}
              layout
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropToTable(e, table.id)}
              className="bg-white rounded-2xl border border-champagne/20 shadow-soft p-6 relative">
              
                <div className="flex justify-between items-center mb-6 border-b border-champagne/10 pb-4">
                  <h3 className="font-serif text-xl text-charcoal">
                    Table {table.number}
                  </h3>
                  <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${table.guestIds.length === table.capacity ? 'bg-success/10 text-success' : 'bg-champagne/10 text-champagne-dark'}`}>
                  
                    {table.guestIds.length} / {table.capacity}
                  </span>
                </div>

                {/* Circular Table Representation */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <div className="absolute inset-4 rounded-full border-4 border-champagne/20 bg-cream-light flex items-center justify-center">
                    <span className="font-serif text-2xl text-champagne/40">
                      {table.number}
                    </span>
                  </div>

                  {/* Seats (dots around the table) */}
                  {Array.from({
                  length: table.capacity
                }).map((_, i) => {
                  const angle = i * 360 / table.capacity;
                  const isOccupied = i < table.guestIds.length;
                  return (
                    <div
                      key={i}
                      className={`absolute w-6 h-6 rounded-full -ml-3 -mt-3 transition-colors ${isOccupied ? 'bg-champagne shadow-md' : 'bg-champagne/10 border border-champagne/30'}`}
                      style={{
                        top: `calc(50% + ${Math.sin(angle * Math.PI / 180) * 50}%)`,
                        left: `calc(50% + ${Math.cos(angle * Math.PI / 180) * 50}%)`
                      }} />);


                })}
                </div>

                {/* Guest List for this table */}
                <div className="space-y-2 min-h-[100px]">
                  {table.guestIds.map((guestId) => {
                  const guest = allAttendees.find((a) => a.id === guestId);
                  if (!guest) return null;
                  return (
                    <div
                      key={guestId}
                      draggable
                      onDragStart={(e) => handleDragStart(e, guestId)}
                      className="p-2 bg-cream-light border border-champagne/10 rounded-md text-sm flex items-center gap-2 cursor-grab active:cursor-grabbing">
                      
                        <GripVertical size={14} className="text-champagne/40" />
                        <span className="truncate">{guest.name}</span>
                      </div>);

                })}
                  {table.guestIds.length === 0 &&
                <div className="text-center text-sm text-muted py-4 italic">
                      Drag guests here
                    </div>
                }
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}