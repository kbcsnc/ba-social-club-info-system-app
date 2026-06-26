function getHeaders(): Record<string, string> {
  return {
    Accept: "application/json",
    "X-UserToken": (window as any).g_ck || ""
  };
}

export interface GroupByResult {
  label: string;
  count: number;
}

export class DashboardService {
  private async fetchCount(table: string, query: string): Promise<number> {
    try {
      const url = `/api/now/stats/${table}?sysparm_query=${encodeURIComponent(query)}&sysparm_count=true`;
      const response = await fetch(url, { headers: getHeaders() });
      if (!response.ok) return 0;
      const data = await response.json();
      return parseInt(data.result?.stats?.count, 10) || 0;
    } catch {
      return 0;
    }
  }

  private async fetchGroupBy(table: string, query: string, groupByField: string): Promise<GroupByResult[]> {
    try {
      const url = `/api/now/stats/${table}?sysparm_query=${encodeURIComponent(query)}&sysparm_group_by=${groupByField}&sysparm_count=true`;
      const response = await fetch(url, { headers: getHeaders() });
      if (!response.ok) return [];
      const data = await response.json();
      const results: GroupByResult[] = [];
      if (Array.isArray(data.result)) {
        for (const item of data.result) {
          const fields = item.groupby_fields || [];
          const label = fields.length > 0 ? (fields[0].display_value || fields[0].value || "Unknown") : "Unknown";
          const count = parseInt(item.stats?.count, 10) || 0;
          results.push({ label, count });
        }
      }
      return results;
    } catch {
      return [];
    }
  }

  private async fetchSum(table: string, query: string, field: string): Promise<number> {
    try {
      const url = `/api/now/stats/${table}?sysparm_query=${encodeURIComponent(query)}&sysparm_sum_fields=${field}`;
      const response = await fetch(url, { headers: getHeaders() });
      if (!response.ok) return 0;
      const data = await response.json();
      return parseFloat(data.result?.stats?.sum?.[field]) || 0;
    } catch {
      return 0;
    }
  }

  private async fetchRecords(table: string, query: string, fields: string, limit?: number): Promise<any[]> {
    try {
      let url = `/api/now/table/${table}?sysparm_query=${encodeURIComponent(query)}&sysparm_fields=${fields}&sysparm_display_value=true`;
      if (limit) url += `&sysparm_limit=${limit}`;
      const response = await fetch(url, { headers: getHeaders() });
      if (!response.ok) return [];
      const data = await response.json();
      return data.result || [];
    } catch {
      return [];
    }
  }

  async getMemberCount(): Promise<number> {
    return this.fetchCount("x_snc_social_club_member", "");
  }

  async getActiveMembers(): Promise<number> {
    return this.fetchCount("x_snc_social_club_member", "current_status=normal");
  }

  async getPendingApplications(): Promise<number> {
    return this.fetchCount("x_snc_social_club_application", "status=waiting");
  }

  async getUpcomingEvents(): Promise<number> {
    const today = new Date().toISOString().split("T")[0];
    return this.fetchCount("x_snc_social_club_event", `status=published^event_date>=${today}`);
  }

  async getMonthlyRevenue(): Promise<number> {
    const now = new Date();
    const startOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
    const endOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()).padStart(2, "0")}`;
    return this.fetchSum("x_snc_social_club_charge_detail", `bill_date>=${startOfMonth}^bill_date<=${endOfMonth}`, "amount");
  }

  async getPostingQueueCount(): Promise<number> {
    const today = new Date().toISOString().split("T")[0];
    return this.fetchCount("x_snc_social_club_posting_log", `post_date=${today}`);
  }

  async getMembersByStatus(): Promise<GroupByResult[]> {
    return this.fetchGroupBy("x_snc_social_club_member", "", "current_status");
  }

  async getApplicationsByStatus(): Promise<GroupByResult[]> {
    return this.fetchGroupBy("x_snc_social_club_application", "", "status");
  }

  async getMembersByDepartment(): Promise<GroupByResult[]> {
    return this.fetchGroupBy("x_snc_social_club_member", "", "department");
  }

  async getGymUtilization(): Promise<{ hv: number; st: number; total: number }> {
    const [hv, st, total] = await Promise.all([
      this.fetchCount("x_snc_social_club_member", "gym_member=true^gym_location=HV"),
      this.fetchCount("x_snc_social_club_member", "gym_member=true^gym_location=ST"),
      this.fetchCount("x_snc_social_club_member", "gym_member=true")
    ]);
    return { hv, st, total };
  }

  async getPostingLogsByType(): Promise<GroupByResult[]> {
    return this.fetchGroupBy("x_snc_social_club_posting_log", "", "post_id");
  }

  async getMonthlyRevenueTrend(): Promise<{ month: string; amount: number }[]> {
    const results: { month: string; amount: number }[] = [];
    const now = new Date();
    for (let i = 17; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const startOfMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
      const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      const endOfMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
      const amount = await this.fetchSum("x_snc_social_club_charge_detail", `bill_date>=${startOfMonth}^bill_date<=${endOfMonth}`, "amount");
      const monthLabel = d.toLocaleString("default", { month: "short", year: "2-digit" });
      if (amount > 0) {
        results.push({ month: monthLabel, amount });
      }
    }
    return results;
  }

  async getPublishedEventsWithStats(): Promise<any[]> {
    const events = await this.fetchRecords(
      "x_snc_social_club_event",
      "status=published",
      "sys_id,event_name,capacity,event_date",
      50
    );
    const enriched: any[] = [];
    for (const evt of events) {
      const sysId = evt.sys_id;
      const [total, confirmed, waiting] = await Promise.all([
        this.fetchCount("x_snc_social_club_application", `event=${sysId}`),
        this.fetchCount("x_snc_social_club_application", `event=${sysId}^status=confirm`),
        this.fetchCount("x_snc_social_club_application", `event=${sysId}^status=waiting`)
      ]);
      const capacity = parseInt(evt.capacity, 10) || 0;
      const utilization = capacity > 0 ? Math.round((confirmed / capacity) * 100) : 0;
      enriched.push({
        event_name: evt.event_name,
        capacity,
        event_date: evt.event_date,
        total_applications: total,
        confirmed,
        waiting,
        utilization
      });
    }
    return enriched;
  }

  async getUserName(): Promise<string> {
    // Try the globally available NOW object first (faster, no network call)
    const nowUser = (window as any).NOW?.user_display_name
      || (window as any).NOW?.user?.name
      || (window as any).NOW?.user?.userID;
    if (nowUser && nowUser !== "undefined") return nowUser;

    try {
      const res = await fetch("/api/now/ui/user", { headers: getHeaders() });
      if (!res.ok) return "User";
      const data = await res.json();
      return data.result?.user_display_name || data.result?.user_name || "User";
    } catch {
      return "User";
    }
  }

  async getRecentActivity(): Promise<any[]> {
    const headers = getHeaders();
    try {
      // Fetch recent applications - use sysparm_display_value=all to get both value and display_value
      const appsRes = await fetch(
        `/api/now/table/x_snc_social_club_application?sysparm_query=ORDERBYDESCsys_created_on&sysparm_fields=number,event,status,sys_created_on&sysparm_display_value=all&sysparm_limit=8`,
        { headers }
      );
      const appsData = await appsRes.json();
      const apps = (appsData.result || []).map((r: any) => {
        const eventName = typeof r.event === 'object' ? (r.event?.display_value || '') : (r.event || '');
        const statusVal = typeof r.status === 'object' ? (r.status?.display_value || '') : (r.status || '');
        const numberVal = typeof r.number === 'object' ? (r.number?.display_value || '') : (r.number || 'Application');
        const timeVal = typeof r.sys_created_on === 'object' ? (r.sys_created_on?.display_value || '') : (r.sys_created_on || '');
        return {
          text: `${numberVal} — ${eventName} (${statusVal})`,
          time: timeVal,
          type: 'application'
        };
      });

      // Fetch recent events
      const eventsRes = await fetch(
        `/api/now/table/x_snc_social_club_event?sysparm_query=ORDERBYDESCsys_created_on&sysparm_fields=event_name,status,sys_created_on&sysparm_display_value=all&sysparm_limit=4`,
        { headers }
      );
      const eventsData = await eventsRes.json();
      const events = (eventsData.result || []).map((r: any) => {
        const name = typeof r.event_name === 'object' ? (r.event_name?.display_value || '') : (r.event_name || '');
        const status = typeof r.status === 'object' ? (r.status?.display_value || '') : (r.status || '');
        const timeVal = typeof r.sys_created_on === 'object' ? (r.sys_created_on?.display_value || '') : (r.sys_created_on || '');
        return {
          text: `Event "${name}" — ${status}`,
          time: timeVal,
          type: 'event'
        };
      });

      // Combine and sort by time
      const all = [...apps, ...events].sort((a, b) => b.time.localeCompare(a.time));
      return all.slice(0, 10);
    } catch {
      return [];
    }
  }
}
