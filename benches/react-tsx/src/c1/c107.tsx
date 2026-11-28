import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component322 } from '../c3/c322';
import { Component323 } from '../c3/c323';
import { Component324 } from '../c3/c324';

interface Item107<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode107 { Compact, Expanded, Hidden }

export interface Component107Props extends BaseProps {
  label?: string;
  initialMode?: Mode107;
  children?: ReactNode;
}

function computeItems107(seed: number, size: number): Item107[] {
  const items: Item107[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 991) % 997 });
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

export function Component107({ id, depth, className, onSelect, label = 'Component 107', initialMode = Mode107.Compact }: Component107Props) {
  const [mode, setMode] = useState<Mode107>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems107(991, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode107.Compact ? Mode107.Expanded : Mode107.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode107.Hidden) return null;

  return (
    <section className={classNames('component-107', className, mode === Mode107.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode107.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component322 id={id + '-322'} depth={depth + 1} onSelect={onSelect} />
        <Component323 id={id + '-323'} depth={depth + 1} onSelect={onSelect} />
        <Component324 id={id + '-324'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
