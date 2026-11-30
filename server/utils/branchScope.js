/**
 * Shared helper for branch-based vs non-branch-based SQL filtering in analytics, cards, and BI.
 *
 * Rules:
 * 1. Check the user's / request's branch first. If the account is branch-based,
 *    filter strictly to their branch(es) (never mixing in `branch_id IS NULL`).
 * 2. If the account is NOT branch-based (no assigned branch and no specific branch selected),
 *    return data that is not branch-based (`branch_id IS NULL OR branch_id = 0`).
 *
 * @param {object} scope - `req.scope` object populated by `requireBranchScope`.
 * @param {string} [alias=""] - Optional table alias (e.g. `"s"` or `"sb"`).
 * @param {object} [user=null] - Optional `req.user` fallback if `req.scope` was not populated.
 * @returns {{ clause: string, params: { branchId: number|null, branchIdsStr: string }, isBranchBased: boolean }}
 */
export function buildBranchFilter(scope = {}, alias = "", user = null) {
  const col = alias ? `${alias}.branch_id` : "branch_id";
  const s = scope || {};

  const cleanIdsStr = String(s.branchIdsStr || "")
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((n) => Number.isFinite(n) && n > 0)
    .join(",");

  const numericBranchId =
    s.branchId !== null &&
    s.branchId !== undefined &&
    s.branchId !== "all" &&
    Number(s.branchId) > 0
      ? Number(s.branchId)
      : null;

  if (s.isBranchBased !== false && cleanIdsStr) {
    return {
      clause: `FIND_IN_SET(${col}, :branchIdsStr)`,
      params: { branchId: numericBranchId, branchIdsStr: cleanIdsStr },
      isBranchBased: true,
    };
  }

  if (s.isBranchBased !== false && numericBranchId) {
    return {
      clause: `${col} = :branchId`,
      params: { branchId: numericBranchId, branchIdsStr: String(numericBranchId) },
      isBranchBased: true,
    };
  }

  // Fallback check on user object if scope wasn't populated by requireBranchScope
  if (s.isBranchBased === undefined && user) {
    const userBranches = Array.isArray(user.branchIds) && user.branchIds.length > 0
      ? user.branchIds.map(Number).filter((n) => Number.isFinite(n) && n > 0)
      : Number(user.branchId || user.branch_id) > 0
        ? [Number(user.branchId || user.branch_id)]
        : [];
    if (userBranches.length > 0) {
      const idsStr = userBranches.join(",");
      return {
        clause: `FIND_IN_SET(${col}, :branchIdsStr)`,
        params: { branchId: userBranches[0], branchIdsStr: idsStr },
        isBranchBased: true,
      };
    }
  }

  // Account is not branch-based -> return non-branch-based data
  return {
    clause: `(${col} IS NULL OR ${col} = 0)`,
    params: { branchId: null, branchIdsStr: "" },
    isBranchBased: false,
  };
}
