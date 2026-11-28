import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component925 } from '../c9/c925';
import { Component926 } from '../c9/c926';
import { Component927 } from '../c9/c927';

interface Item308<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode308 { Compact, Expanded, Hidden }

export interface Component308Props extends BaseProps {
  label?: string;
  initialMode?: Mode308;
  children?: ReactNode;
}

function computeItems308(seed: number, size: number): Item308[] {
  const items: Item308[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 642) % 997 });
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

export function Component308({ id, depth, className, onSelect, label = 'Component 308', initialMode = Mode308.Compact }: Component308Props) {
  const [mode, setMode] = useState<Mode308>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems308(642, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode308.Compact ? Mode308.Expanded : Mode308.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode308.Hidden) return null;

  return (
    <section className={classNames('component-308', className, mode === Mode308.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode308.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component925 id={id + '-925'} depth={depth + 1} onSelect={onSelect} />
        <Component926 id={id + '-926'} depth={depth + 1} onSelect={onSelect} />
        <Component927 id={id + '-927'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
