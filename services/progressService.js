class ProgressService {
  constructor() {
    this.jobs = new Map();
  }

  createJob(jobId) {
    const job = {
      id: jobId,
      status: 'pending',
      progress: 0,
      currentStep: '',
      steps: [
        { name: 'Analyzing .NET project', progress: 0 },
        { name: 'Converting C# to Java', progress: 0 },
        { name: 'Generating Quarkus project', progress: 0 },
        { name: 'Creating final package', progress: 0 }
      ],
      result: null,
      error: null,
      createdAt: new Date()
    };
    
    this.jobs.set(jobId, job);
    return job;
  }

  updateJob(jobId, updates) {
    const job = this.jobs.get(jobId);
    if (job) {
      Object.assign(job, updates);
      job.updatedAt = new Date();
    }
    return job;
  }

  updateProgress(jobId, stepIndex, progress, currentStep = '') {
    const job = this.jobs.get(jobId);
    if (job) {
      job.steps[stepIndex].progress = progress;
      job.progress = this.calculateOverallProgress(job);
      job.currentStep = currentStep || job.steps[stepIndex].name;
      job.updatedAt = new Date();
    }
    return job;
  }

  calculateOverallProgress(job) {
    const totalSteps = job.steps.length;
    const totalProgress = job.steps.reduce((sum, step) => sum + step.progress, 0);
    return Math.round(totalProgress / totalSteps);
  }

  completeJob(jobId, result) {
    const job = this.jobs.get(jobId);
    if (job) {
      job.status = 'completed';
      job.progress = 100;
      job.result = result;
      job.completedAt = new Date();
    }
    return job;
  }

  failJob(jobId, error) {
    const job = this.jobs.get(jobId);
    if (job) {
      job.status = 'failed';
      job.error = error;
      job.failedAt = new Date();
    }
    return job;
  }

  getJob(jobId) {
    return this.jobs.get(jobId);
  }

  deleteJob(jobId) {
    return this.jobs.delete(jobId);
  }

  getAllJobs() {
    return Array.from(this.jobs.values());
  }

  // Clean up old jobs (older than 1 hour)
  cleanup() {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    for (const [jobId, job] of this.jobs.entries()) {
      if (job.createdAt < oneHourAgo) {
        this.jobs.delete(jobId);
      }
    }
  }
}

module.exports = new ProgressService();
