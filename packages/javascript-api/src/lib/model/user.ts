/**
 * Represents a single user picture.
 * The 'medium' sized user picture is available if the user has an image.
 */
interface Picture {
  size: 'small' | 'medium' | 'large';
  url: string;
}

/**
 * The built-in role types that Qminder manages.
 *
 * `CLERK` - the user can only serve visitors and see the Welcome screen.<br>
 * `MANAGER` - the user can edit the settings and view stats of one location.<br>
 * `ADMIN` - the user can edit and view all locations for the account.<br>
 * `OWNER` - the user has all rights over all locations in the account.
 */
export type ManagedRoleType = 'CLERK' | 'MANAGER' | 'ADMIN' | 'OWNER';

/**
 * The type of a user role.
 *
 * It is one of the managed role types, or the name of a custom role that the account created.
 * A custom role name can be any string, so do not assume that the list of values is closed.
 */
export type RoleType = ManagedRoleType | (string & {});

/**
 * Represents a single user role.
 * If the role type is 'ADMIN' or 'OWNER', there is no location specified.
 */
export interface UserRole {
  id: number;
  type: RoleType;
  location?: number;
  /**
   * True when the role is a managed role (`CLERK`, `MANAGER`, `ADMIN` or `OWNER`).
   * False when the role is a custom role that the account created.
   *
   * The GraphQL API returns this field. The HTTP API `/v1/users` does not return it.
   */
  managed?: boolean;
}

/**
 * Represents a single scope that a user holds.
 * If `locationId` is not specified, the scope applies to all locations of the account.
 */
export interface ScopeGrant {
  /**
   * The scope name. For example, 'tickets:read'.
   */
  scope: string;
  /**
   * The ID of the location that the scope applies to.
   */
  locationId?: number;
}

/**
 * A user role that can be given when a user is created with the HTTP API.
 * Only the managed role types `CLERK`, `MANAGER` and `ADMIN` are accepted.
 * `CLERK` and `MANAGER` need a location.
 */
export interface NewUserRole {
  type: Exclude<ManagedRoleType, 'OWNER'>;
  location?: number;
}

/**
 * Represents an employee. A User can log in to the Qminder Dashboard, manage (create/edit/call)
 * visitors, and potentially more if they have additional rights.
 *
 * Employees can have a profile picture, which will be scaled to potentially multiple sizes.
 * The 'medium' picture size is 200x200.
 */
export interface User {
  /**
   * This user's unique ID.
   * For example, 12345
   */
  id: number;
  /**
   * This user's email address.
   * They can use the email address to log in, and to receive Qminder notifications.
   * For example: 'jane.smith@example.com'.
   */
  email: string;
  /**
   * This user's first name.
   * For example, 'Jane'
   */
  firstName: string;
  /**
   * This user's last name.
   * For example, 'Smith'
   */
  lastName: string;
  /**
   * The user's currently selected desk.
   */
  desk: number;
  /**
   * The user's currently selected location.
   */
  selectedLocation: number;
  /**
   * This user's profile pictures, in various sizes. A 'medium' size is guaranteed.
   */
  picture: Array<Picture>;
  /**
   * The user's roles.
   */
  roles: Array<UserRole>;
  /**
   * The scopes that the user's roles give.
   *
   * The GraphQL API returns this field. The HTTP API `/v1/users` does not return it.
   */
  scopes?: Array<ScopeGrant>;
}
