---
title: Roles and permissions
---

# Roles and permissions

## The five roles

Each role can do everything the roles before it can do, and it has its own rights in addition.

```
Guest → Participant → Coordinator → Creator → Admin
```

| Role | Intended for |
|------|--------------|
| **Guest** | Takes part in a run without an account. The app creates the guest on joining. |
| **Participant** | Like a guest, but with a permanent account. The account works on several devices and for several runs. |
| **Coordinator** | Leads runs: create, start, pause, end, score, send notices, read statistics. |
| **Creator** | Maintains the content: rallyes, stations and challenges. |
| **Admin** | Manages the organization: users and roles, settings, legal texts, retention, media and logs. |

## Who may do what

| Action | Guest | Part. | Coord. | Creator | Admin |
|--------|:-----:|:-----:|:------:|:-------:|:-----:|
| Take part in a run, send answers | ✓ | ✓ | ✓ | ✓ | ✓ |
| Write in your **own** team chat | ✓ | ✓ | ✓ | ✓ | ✓ |
| Read and write in the chat of **another** team | | | on request¹ | on request¹ | on request¹ |
| Create, start, pause, end runs | | | ✓ | ✓ | ✓ |
| Score answers, take back a score | | | ✓ | ✓ | ✓ |
| Send notices | | | ✓ | ✓ | ✓ |
| Read and export statistics | | | ✓ | ✓ | ✓ |
| Create, change and archive rallyes, stations and challenges | | | | ✓ | ✓ |
| Restore archived content | | | | | ✓ |
| Manage users and roles | | | | | ✓ |
| Settings, legal texts, retention and media | | | | | ✓ |
| Read and export the logs | | | | | ✓ |

¹ **Team chats are private.** The coordinator reads a team chat only after the team asks for it with **Request help**. The coordinator then also sees the earlier messages. When the coordinator leaves the chat, the access ends. This rule applies to every role from coordinator upwards, also to admins. Details: [The run page](../coordinator/monitoring) and [Team chat](../participant/chat).

## Assigning roles

You assign a role under **Administration → Users**, when you invite a person or with **Edit**. The app asks before it changes a role, and the change takes effect at once. More under [Users](users).

:::tip Grant sparingly
Always assign the lowest role that is enough. A person who only leads runs does not need the creator role. A person who only maintains content does not need the admin role. A compromised account then does less damage.
:::

## Two-factor sign-in for admins

An account with the admin role must set up two-factor sign-in. Until then, the app takes the person to the setup at every sign-in, and the rest of the app stays locked. For all other roles the second factor is optional. See [Two-factor sign-in](2fa).
