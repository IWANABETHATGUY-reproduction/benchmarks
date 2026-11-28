import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component751 } from '../c7/c751';
import { Component752 } from '../c7/c752';
import { Component753 } from '../c7/c753';

interface Item250<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode250 { Compact, Expanded, Hidden }

export interface Component250Props extends BaseProps {
  label?: string;
  initialMode?: Mode250;
  children?: ReactNode;
}

function computeItems250(seed: number, size: number): Item250[] {
  const items: Item250[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 735) % 997 });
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

export function Component250({ id, depth, className, onSelect, label = 'Component 250', initialMode = Mode250.Compact }: Component250Props) {
  const [mode, setMode] = useState<Mode250>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems250(735, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode250.Compact ? Mode250.Expanded : Mode250.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode250.Hidden) return null;

  return (
    <section className={classNames('component-250', className, mode === Mode250.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode250.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component751 id={id + '-751'} depth={depth + 1} onSelect={onSelect} />
        <Component752 id={id + '-752'} depth={depth + 1} onSelect={onSelect} />
        <Component753 id={id + '-753'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
