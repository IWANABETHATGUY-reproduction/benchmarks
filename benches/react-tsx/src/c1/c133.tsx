import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component400 } from '../c4/c400';
import { Component401 } from '../c4/c401';
import { Component402 } from '../c4/c402';

interface Item133<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode133 { Compact, Expanded, Hidden }

export interface Component133Props extends BaseProps {
  label?: string;
  initialMode?: Mode133;
  children?: ReactNode;
}

function computeItems133(seed: number, size: number): Item133[] {
  const items: Item133[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 669) % 997 });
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

export function Component133({ id, depth, className, onSelect, label = 'Component 133', initialMode = Mode133.Compact }: Component133Props) {
  const [mode, setMode] = useState<Mode133>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems133(669, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode133.Compact ? Mode133.Expanded : Mode133.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode133.Hidden) return null;

  return (
    <section className={classNames('component-133', className, mode === Mode133.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode133.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component400 id={id + '-400'} depth={depth + 1} onSelect={onSelect} />
        <Component401 id={id + '-401'} depth={depth + 1} onSelect={onSelect} />
        <Component402 id={id + '-402'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
