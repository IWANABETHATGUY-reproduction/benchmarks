import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4348 } from '../c43/c4348';
import { Component4349 } from '../c43/c4349';
import { Component4350 } from '../c43/c4350';

interface Item1449<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1449 { Compact, Expanded, Hidden }

export interface Component1449Props extends BaseProps {
  label?: string;
  initialMode?: Mode1449;
  children?: ReactNode;
}

function computeItems1449(seed: number, size: number): Item1449[] {
  const items: Item1449[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 325) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component1449({ id, depth, className, onSelect, label = 'Component 1449', initialMode = Mode1449.Compact }: Component1449Props) {
  const [mode, setMode] = useState<Mode1449>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1449(325, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1449.Compact ? Mode1449.Expanded : Mode1449.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1449.Hidden) return null;

  return (
    <section className={classNames('component-1449', className, mode === Mode1449.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1449.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4348 id={id + '-4348'} depth={depth + 1} onSelect={onSelect} />
        <Component4349 id={id + '-4349'} depth={depth + 1} onSelect={onSelect} />
        <Component4350 id={id + '-4350'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
