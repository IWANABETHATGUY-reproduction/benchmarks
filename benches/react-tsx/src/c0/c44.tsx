import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component133 } from '../c1/c133';
import { Component134 } from '../c1/c134';
import { Component135 } from '../c1/c135';

interface Item44<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode44 { Compact, Expanded, Hidden }

export interface Component44Props extends BaseProps {
  label?: string;
  initialMode?: Mode44;
  children?: ReactNode;
}

function computeItems44(seed: number, size: number): Item44[] {
  const items: Item44[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 576) % 997 });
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

export function Component44({ id, depth, className, onSelect, label = 'Component 44', initialMode = Mode44.Compact }: Component44Props) {
  const [mode, setMode] = useState<Mode44>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems44(576, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode44.Compact ? Mode44.Expanded : Mode44.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode44.Hidden) return null;

  return (
    <section className={classNames('component-44', className, mode === Mode44.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode44.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component133 id={id + '-133'} depth={depth + 1} onSelect={onSelect} />
        <Component134 id={id + '-134'} depth={depth + 1} onSelect={onSelect} />
        <Component135 id={id + '-135'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
