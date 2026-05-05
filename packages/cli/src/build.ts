/**
 * Build command for SagaraUI CLI with improved logging
 */

import chalk from 'chalk'
import ora from 'ora'
import { build } from 'sagaraui'

export interface BuildCommandOptions {
  watch?: boolean
  output?: string
  minify?: boolean
}

export async function runBuildCommand(options: BuildCommandOptions = {}) {
  console.log(chalk.bold.blue('SagaraUI CLI - Build Command'))
  console.log(chalk.gray(''.repeat(40)))
  
  const startTime = Date.now()
  const spinner = ora('🚀 Starting SagaraUI build...').start()
  
  try {
    const buildOptions: any = {}
    
    if (options.output) {
      buildOptions.output = { outputPath: options.output }
    }
    
    if (options.minify !== undefined) {
      buildOptions.generator = { minify: options.minify }
    }
    
    spinner.text = '⚙️ Loading configuration...'
    
    const result = await build(buildOptions)
    const buildTime = Date.now() - startTime
    
    // Success
    spinner.succeed(chalk.green('🎉 Build completed successfully!'))
    
    // Display results with enhanced colors and timing
    console.log()
    console.log(chalk.bold('📊 Build Statistics:'))
    console.log(chalk.cyan(`  ✓ Scanned ${result.scanResult.files.length} files`))
    console.log(chalk.cyan(`  ✓ Found ${result.scanResult.utilities.length} utilities`))
    console.log(chalk.cyan(`  ✓ Generated ${result.stats.valid} valid utilities`))
    
    if (result.stats.invalid > 0) {
      console.log(chalk.yellow(`  ⚠ Invalid utilities: ${result.stats.invalid}`))
      if (result.stats.invalid > 5) {
        console.log(chalk.gray(`   Showing first 5 invalid utilities`))
      }
    }
    
    if (result.stats.duplicates > 0) {
      console.log(chalk.yellow(`  ⚠ Duplicate utilities: ${result.stats.duplicates}`))
    }
    
    console.log(chalk.green(`  ⏱️ Built in ${buildTime}ms`))
    console.log()
    console.log(chalk.bold.green('✔ Success! Your SagaraUI styles are ready to use.'))
    console.log(chalk.gray(`   Generated CSS file: .sagara/sagara.css`))
    
  } catch (error) {
    const buildTime = Date.now() - startTime
    spinner.fail(chalk.red('❌ Build failed'))
    
    // Enhanced error handling
    console.error()
    console.error(chalk.bold.red('🔥 Build Error Details:'))
    console.error(chalk.gray('─'.repeat(50)))
    
    if (error instanceof Error) {
      console.error(chalk.red(`Error: ${error.message}`))
      
      // Provide helpful suggestions based on common errors
      if (error.message.includes('ENOENT')) {
        console.error()
        console.error(chalk.yellow('💡 Suggestion: Check if the input directory exists'))
      } else if (error.message.includes('EACCES')) {
        console.error()
        console.error(chalk.yellow('💡 Suggestion: Check file permissions'))
      } else if (error.message.includes('config')) {
        console.error()
        console.error(chalk.yellow('💡 Suggestion: Check your sagara.config.ts file'))
      } else if (error.message.includes('utility')) {
        console.error()
        console.error(chalk.yellow('💡 Suggestion: Verify utility names are correct'))
      }
    } else {
      console.error(chalk.red('Unknown error occurred'))
    }
    
    console.error(chalk.gray(`⏱️ Failed after ${buildTime}ms`))
    console.error()
    console.error(chalk.blue('📚 Need help?'))
    console.error(chalk.gray('   • Check docs: https://sagaraui.dev/docs'))
    console.error(chalk.gray('   • Report issues: https://github.com/sagaraui/sagaraui/issues'))
    
    process.exit(1)
  }
}
