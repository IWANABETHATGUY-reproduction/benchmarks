import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component778 } from '../c7/c778';
import { Component779 } from '../c7/c779';
import { Component780 } from '../c7/c780';

interface Item259<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode259 { Compact, Expanded, Hidden }

export interface Component259Props extends BaseProps {
  label?: string;
  initialMode?: Mode259;
  children?: ReactNode;
}

function computeItems259(seed: number, size: number): Item259[] {
  const items: Item259[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 957) % 997 });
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

export function Component259({ id, depth, className, onSelect, label = 'Component 259', initialMode = Mode259.Compact }: Component259Props) {
  const [mode, setMode] = useState<Mode259>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems259(957, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode259.Compact ? Mode259.Expanded : Mode259.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode259.Hidden) return null;

  return (
    <section className={classNames('component-259', className, mode === Mode259.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode259.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component778 id={id + '-778'} depth={depth + 1} onSelect={onSelect} />
        <Component779 id={id + '-779'} depth={depth + 1} onSelect={onSelect} />
        <Component780 id={id + '-780'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
