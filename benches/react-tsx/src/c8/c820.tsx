import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2461 } from '../c24/c2461';
import { Component2462 } from '../c24/c2462';
import { Component2463 } from '../c24/c2463';

interface Item820<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode820 { Compact, Expanded, Hidden }

export interface Component820Props extends BaseProps {
  label?: string;
  initialMode?: Mode820;
  children?: ReactNode;
}

function computeItems820(seed: number, size: number): Item820[] {
  const items: Item820[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 135) % 997 });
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

export function Component820({ id, depth, className, onSelect, label = 'Component 820', initialMode = Mode820.Compact }: Component820Props) {
  const [mode, setMode] = useState<Mode820>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems820(135, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode820.Compact ? Mode820.Expanded : Mode820.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode820.Hidden) return null;

  return (
    <section className={classNames('component-820', className, mode === Mode820.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode820.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2461 id={id + '-2461'} depth={depth + 1} onSelect={onSelect} />
        <Component2462 id={id + '-2462'} depth={depth + 1} onSelect={onSelect} />
        <Component2463 id={id + '-2463'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
