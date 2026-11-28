import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component541 } from '../c5/c541';
import { Component542 } from '../c5/c542';
import { Component543 } from '../c5/c543';

interface Item180<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode180 { Compact, Expanded, Hidden }

export interface Component180Props extends BaseProps {
  label?: string;
  initialMode?: Mode180;
  children?: ReactNode;
}

function computeItems180(seed: number, size: number): Item180[] {
  const items: Item180[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 141) % 997 });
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

export function Component180({ id, depth, className, onSelect, label = 'Component 180', initialMode = Mode180.Compact }: Component180Props) {
  const [mode, setMode] = useState<Mode180>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems180(141, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode180.Compact ? Mode180.Expanded : Mode180.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode180.Hidden) return null;

  return (
    <section className={classNames('component-180', className, mode === Mode180.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode180.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component541 id={id + '-541'} depth={depth + 1} onSelect={onSelect} />
        <Component542 id={id + '-542'} depth={depth + 1} onSelect={onSelect} />
        <Component543 id={id + '-543'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
