/**
 * SagaraUI CLI - The AI-ready styling framework CLI tool
 * 
 * Main CLI entry point with build command support
 */

import { runBuildCommand } from './build'
import chalk from 'chalk'

const args = process.argv.slice(2)
const command = args[0]

async function main() {
  switch (command) {
    case 'build':
      await runBuildCommand()
      break
    
    case 'version':
    case '--version':
    case '-v':
      console.log(chalk.bold.blue('SagaraUI CLI'))
      console.log(chalk.gray(`version 0.0.1`))
      break
    
    case 'help':
    case '--help':
    case '-h':
      console.log(chalk.bold.blue('SagaraUI CLI - The AI-ready styling framework'))
      console.log(chalk.gray(''.repeat(50)))
      console.log(chalk.bold('Usage:'))
      console.log(chalk.cyan('  sagara <command>'))
      console.log()
      console.log(chalk.bold('Commands:'))
      console.log(chalk.cyan('  build     ') + chalk.gray('Build CSS from utilities'))
      console.log(chalk.cyan('  version   ') + chalk.gray('Show version'))
      console.log(chalk.cyan('  help      ') + chalk.gray('Show this help message'))
      console.log()
      console.log(chalk.bold('Examples:'))
      console.log(chalk.cyan('  sagara build'))
      console.log(chalk.cyan('  sagara version'))
      console.log()
      break
    
    default:
      if (command) {
        console.error(chalk.red(`Unknown command: ${command}`))
        console.log(chalk.cyan('Run "sagara help" for available commands'))
        process.exit(1)
      } else {
        console.log('Welcome to SagaraUI')
        console.log('Run "sagara --help" for available commands')
      }
  }
}

main().catch(error => {
  console.error('CLI Error:', error)
  process.exit(1)
})
