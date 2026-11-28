import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component460 } from '../c4/c460';
import { Component461 } from '../c4/c461';
import { Component462 } from '../c4/c462';

interface Item153<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode153 { Compact, Expanded, Hidden }

export interface Component153Props extends BaseProps {
  label?: string;
  initialMode?: Mode153;
  children?: ReactNode;
}

function computeItems153(seed: number, size: number): Item153[] {
  const items: Item153[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 427) % 997 });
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

export function Component153({ id, depth, className, onSelect, label = 'Component 153', initialMode = Mode153.Compact }: Component153Props) {
  const [mode, setMode] = useState<Mode153>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems153(427, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode153.Compact ? Mode153.Expanded : Mode153.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode153.Hidden) return null;

  return (
    <section className={classNames('component-153', className, mode === Mode153.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode153.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component460 id={id + '-460'} depth={depth + 1} onSelect={onSelect} />
        <Component461 id={id + '-461'} depth={depth + 1} onSelect={onSelect} />
        <Component462 id={id + '-462'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
