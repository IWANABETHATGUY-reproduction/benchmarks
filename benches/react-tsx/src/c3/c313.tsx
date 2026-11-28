import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component940 } from '../c9/c940';
import { Component941 } from '../c9/c941';
import { Component942 } from '../c9/c942';

interface Item313<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode313 { Compact, Expanded, Hidden }

export interface Component313Props extends BaseProps {
  label?: string;
  initialMode?: Mode313;
  children?: ReactNode;
}

function computeItems313(seed: number, size: number): Item313[] {
  const items: Item313[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 773) % 997 });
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

export function Component313({ id, depth, className, onSelect, label = 'Component 313', initialMode = Mode313.Compact }: Component313Props) {
  const [mode, setMode] = useState<Mode313>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems313(773, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode313.Compact ? Mode313.Expanded : Mode313.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode313.Hidden) return null;

  return (
    <section className={classNames('component-313', className, mode === Mode313.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode313.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component940 id={id + '-940'} depth={depth + 1} onSelect={onSelect} />
        <Component941 id={id + '-941'} depth={depth + 1} onSelect={onSelect} />
        <Component942 id={id + '-942'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
