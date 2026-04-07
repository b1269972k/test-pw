  /**
   * Helper method to create Basic AUTH headers.
   * @param username Username you are trying to login with.
   * @param password Password you are trying to login with.
   * @example
   * const headers =
   *  api.createBasicHeader(data[env].automation_user.username, data[env].automation_user.password);
   */
  export function createBasicHeader(username:string, password:string) {
    return {
      Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`,
    };
  }

  export function createBasicContentHeader() {
    return { 'Content-Type': 'application/json' }
  }

  export function createBearerHeader(token: string) {
    return { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }
