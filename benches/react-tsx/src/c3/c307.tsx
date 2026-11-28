import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component922 } from '../c9/c922';
import { Component923 } from '../c9/c923';
import { Component924 } from '../c9/c924';

interface Item307<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode307 { Compact, Expanded, Hidden }

export interface Component307Props extends BaseProps {
  label?: string;
  initialMode?: Mode307;
  children?: ReactNode;
}

function computeItems307(seed: number, size: number): Item307[] {
  const items: Item307[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 507) % 997 });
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

export function Component307({ id, depth, className, onSelect, label = 'Component 307', initialMode = Mode307.Compact }: Component307Props) {
  const [mode, setMode] = useState<Mode307>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems307(507, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode307.Compact ? Mode307.Expanded : Mode307.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode307.Hidden) return null;

  return (
    <section className={classNames('component-307', className, mode === Mode307.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode307.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component922 id={id + '-922'} depth={depth + 1} onSelect={onSelect} />
        <Component923 id={id + '-923'} depth={depth + 1} onSelect={onSelect} />
        <Component924 id={id + '-924'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
