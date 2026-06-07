# OLYMPIAD X — API Map

Base URL: `/api`  ·  Auth: `Authorization: Bearer <JWT>`

## Auth  (`/auth`)
| Method | Path | Body / Query | Access |
|---|---|---|---|
| POST | `/register` | email, password, full_name, phone?, role? | public |
| POST | `/login` | email, password | public |
| GET | `/verify?token=` | verify token | public |

## Events  (`/events`)
| GET | `/` | list events | public |
| GET | `/:id` | event detail | public |
| POST | `/` | create event | admin, super_admin |
| PATCH | `/:id` | update | admin, super_admin |

## Registrations  (`/registrations`)
| POST | `/` | participant_id, event_id, team_id? | participant, team_captain |
| GET | `/me` | my registrations | participant |
| PATCH | `/:id/status` | confirm/waitlist/cancel | admin, school_coordinator |

## Tickets  (`/tickets`)
| POST | `/` | type | participant, guest |
| GET | `/me` | my tickets (with QR) | authenticated |
| POST | `/:id/transfer` | to_email | owner |
| POST | `/validate` | qr_payload | volunteer, admin |
| GET | `/:id/pdf` | download ticket PDF | owner |

## Sports  (`/sports`)
| GET | `/events/:id/fixtures` | match list | public |
| GET | `/events/:id/standings` | group table | public |
| GET | `/events/:id/bracket` | knockout tree | public |
| PATCH | `/matches/:id/score` | home_score, away_score, status | judge, admin |

## Schools  (`/schools`)
| GET | `/` | list | public |
| GET | `/:id/dashboard` | team + participant analytics | school_coordinator |
| POST | `/:id/teams` | create team | school_coordinator, team_captain |

## Sponsors  (`/sponsors`)
| GET | `/` | showcase by tier | public |
| GET | `/:id/analytics` | impressions | sponsor, admin |

## Admin  (`/admin`)
| GET | `/analytics/revenue` | ticket revenue | admin, super_admin |
| GET | `/analytics/attendance` | scan counts | admin, super_admin |
| GET | `/participants` | manage participants | admin |
| POST | `/scan` | qr_payload (attendance) | volunteer, admin |

## Roles
`guest · participant · team_captain · school_coordinator · volunteer · judge · sponsor · admin · super_admin`
RBAC enforced via `authorize(...roles)` middleware on each route.
