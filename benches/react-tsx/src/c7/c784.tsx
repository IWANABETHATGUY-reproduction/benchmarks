import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2353 } from '../c23/c2353';
import { Component2354 } from '../c23/c2354';
import { Component2355 } from '../c23/c2355';

interface Item784<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode784 { Compact, Expanded, Hidden }

export interface Component784Props extends BaseProps {
  label?: string;
  initialMode?: Mode784;
  children?: ReactNode;
}

function computeItems784(seed: number, size: number): Item784[] {
  const items: Item784[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 737) % 997 });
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

export function Component784({ id, depth, className, onSelect, label = 'Component 784', initialMode = Mode784.Compact }: Component784Props) {
  const [mode, setMode] = useState<Mode784>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems784(737, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode784.Compact ? Mode784.Expanded : Mode784.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode784.Hidden) return null;

  return (
    <section className={classNames('component-784', className, mode === Mode784.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode784.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2353 id={id + '-2353'} depth={depth + 1} onSelect={onSelect} />
        <Component2354 id={id + '-2354'} depth={depth + 1} onSelect={onSelect} />
        <Component2355 id={id + '-2355'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
