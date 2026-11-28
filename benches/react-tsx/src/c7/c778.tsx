import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2335 } from '../c23/c2335';
import { Component2336 } from '../c23/c2336';
import { Component2337 } from '../c23/c2337';

interface Item778<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode778 { Compact, Expanded, Hidden }

export interface Component778Props extends BaseProps {
  label?: string;
  initialMode?: Mode778;
  children?: ReactNode;
}

function computeItems778(seed: number, size: number): Item778[] {
  const items: Item778[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 609) % 997 });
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

export function Component778({ id, depth, className, onSelect, label = 'Component 778', initialMode = Mode778.Compact }: Component778Props) {
  const [mode, setMode] = useState<Mode778>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems778(609, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode778.Compact ? Mode778.Expanded : Mode778.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode778.Hidden) return null;

  return (
    <section className={classNames('component-778', className, mode === Mode778.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode778.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2335 id={id + '-2335'} depth={depth + 1} onSelect={onSelect} />
        <Component2336 id={id + '-2336'} depth={depth + 1} onSelect={onSelect} />
        <Component2337 id={id + '-2337'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
