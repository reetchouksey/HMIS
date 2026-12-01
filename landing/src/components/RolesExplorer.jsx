import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, Lock, Search, Shield, UserCheck } from 'lucide-react';
import { ROLES_DATA, getRoleDetails } from '../content';
import { Reveal } from './Reveal';
import './RolesExplorer.css';

const DEFAULT_PREVIEW_COUNTS = {
  roles: 4,
  departments: 3,
  support: 3,
};

export function RolesExplorer() {
  const [selectedRole, setSelectedRole] = useState({ name: 'Doctor', groupId: 'roles' });
  const [query, setQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState({
    roles: false,
    departments: false,
    support: false,
  });

  const toggleGroup = (groupId) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const isFiltering = query.trim().length > 0;

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ROLES_DATA.groups;
    return ROLES_DATA.groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  const details = getRoleDetails(selectedRole.name, selectedRole.groupId);

  return (
    <section id="roles" className="section">
      <div className="container">
        {/* 2-Column Header: Covers blank space on right with enterprise governance card */}
        <Reveal className="roles-header-split">
          <div className="roles-header-left">
            <span className="eyebrow">{ROLES_DATA.eyebrow}</span>
            <h2>{ROLES_DATA.headline}</h2>
            <p className="section-lead">{ROLES_DATA.lead}</p>
          </div>

          <div className="roles-header-card" aria-hidden="true">
            <div className="roles-header-card__badge">
              <Shield size={14} />
              <span>Zero-Trust Permission Matrix</span>
            </div>
            <div className="roles-header-stats">
              <div className="roles-header-stat">
                <span className="roles-header-stat__val">30</span>
                <span className="roles-header-stat__label">Hospital Roles</span>
              </div>
              <div className="roles-header-stat">
                <span className="roles-header-stat__val">12</span>
                <span className="roles-header-stat__label">Scoped Clinicians</span>
              </div>
              <div className="roles-header-stat">
                <span className="roles-header-stat__val">12</span>
                <span className="roles-header-stat__label">Support Desks</span>
              </div>
            </div>
            <div className="roles-header-card__footer">
              <span className="roles-header-card__dot" />
              <span>Tamper-evident SHA-256 audit log on every action</span>
            </div>
          </div>
        </Reveal>

        <div className="roles-layout">
          <div className="roles-catalog">
            <div className="roles-search">
              <Search size={15} className="roles-search__icon" aria-hidden="true" />
              <label htmlFor="role-filter" className="sr-only">
                Filter roles
              </label>
              <input
                id="role-filter"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter 54 roles (e.g. Cardiology, TPA, CSSD, DPO)..."
                className="roles-search__input"
              />
            </div>

            {filteredGroups.length === 0 ? (
              <div className="roles-empty">
                No role matches &ldquo;{query}&rdquo;. Try clearing the filter.
              </div>
            ) : (
              filteredGroups.map((group) => {
                const isExpanded = expandedGroups[group.id] || isFiltering;
                const previewLimit = DEFAULT_PREVIEW_COUNTS[group.id] || 4;
                const visibleItems = isExpanded
                  ? group.items
                  : group.items.slice(0, previewLimit);
                const hiddenCount = group.items.length - previewLimit;

                return (
                  <div key={group.id} className="roles-group">
                    <div className="roles-group__head">
                      <span>{group.label}</span>
                      <span className="roles-group__count">{group.items.length}</span>
                    </div>

                    <div className="roles-chips" role="listbox" aria-label={group.label}>
                      {visibleItems.map((roleName) => {
                        const active = selectedRole.name === roleName;
                        return (
                          <button
                            key={roleName}
                            type="button"
                            role="option"
                            aria-selected={active}
                            className={`role-chip ${active ? 'is-active' : ''}`}
                            onClick={() => setSelectedRole({ name: roleName, groupId: group.id })}
                          >
                            {roleName}
                          </button>
                        );
                      })}

                      {/* See more / Show less button */}
                      {!isFiltering && hiddenCount > 0 && (
                        <button
                          type="button"
                          className="role-chip role-chip--toggle"
                          onClick={() => toggleGroup(group.id)}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? (
                            <>
                              <span>Show less</span>
                              <ChevronUp size={13} />
                            </>
                          ) : (
                            <>
                              <span>See more (+{hiddenCount})</span>
                              <ChevronDown size={13} />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <aside className="role-inspector" aria-live="polite" aria-label="Selected role details">
            <div className="role-inspector__head">
              <div className="role-inspector__scope">{details.scope}</div>
              <h3 className="role-inspector__title">{selectedRole.name}</h3>
              <p className="role-inspector__summary">{details.summary}</p>
            </div>

            <div className="role-inspector__block">
              <div className="role-inspector__label">
                <Eye size={14} />
                <span>What this role sees</span>
              </div>
              <ul>
                {details.sees.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="role-inspector__block">
              <div className="role-inspector__label">
                <UserCheck size={14} />
                <span>Permitted actions</span>
              </div>
              <ul>
                {details.actions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="role-inspector__boundary">
              <div className="role-inspector__label">
                <Lock size={14} />
                <span>Boundary &amp; audit rule</span>
              </div>
              <p>{details.restricted}</p>
            </div>

            <div className="role-inspector__footer">
              <Shield size={14} />
              <span>Every session is role-scoped and written to the audit chain.</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
