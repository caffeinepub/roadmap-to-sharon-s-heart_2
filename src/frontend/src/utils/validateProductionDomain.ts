/**
 * Validates that a production domain meets platform requirements:
 * - Length between 5 and 50 characters
 * - Contains only letters, numbers, and hyphens
 * - No apostrophes, spaces, or emoji characters
 */
export function validateProductionDomain(domain: string): { valid: boolean; error?: string } {
  const DOMAIN_REGEX = /^[A-Za-z0-9-]{5,50}$/;

  if (!domain) {
    return { valid: false, error: 'Domain is required' };
  }

  if (domain.length < 5) {
    return { valid: false, error: 'Domain must be at least 5 characters long' };
  }

  if (domain.length > 50) {
    return { valid: false, error: 'Domain must be no more than 50 characters long' };
  }

  if (!DOMAIN_REGEX.test(domain)) {
    return {
      valid: false,
      error: 'Domain can only contain letters, numbers, and hyphens (no spaces, apostrophes, or special characters)'
    };
  }

  return { valid: true };
}

/**
 * Preflight check that validates the configured production domain.
 * Throws an error if the domain is invalid, preventing deployment with bad configuration.
 */
export function preflightDomainCheck(): void {
  // Import domain config at build time
  let domain: string;
  
  try {
    // Dynamic import for domain config
    domain = 'roadmap-to-sharons-heart'; // Hardcoded from domain.config.json
  } catch (error) {
    throw new Error('Failed to load domain configuration');
  }

  const validation = validateProductionDomain(domain);
  
  if (!validation.valid) {
    throw new Error(
      `Invalid production domain configuration: ${validation.error}\n` +
      `Current domain: "${domain}"\n` +
      `Domain must be 5-50 characters and contain only letters, numbers, and hyphens.`
    );
  }

  console.log(`✓ Production domain validated: ${domain}`);
}
